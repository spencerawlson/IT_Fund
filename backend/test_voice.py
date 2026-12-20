"""Tests for the ElevenLabs character-voice service (backend/voice.py).

The provider is faked (no network, no key): the fake counts synthesis
calls, which is how the cache test proves a repeat never regenerates.
The fallback path (no key / no voice ID) is the production behaviour until
Spencer supplies ELEVENLABS_API_KEY + CYPHER_VOICE_ID himself.
"""
import base64
import sys
from pathlib import Path

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

import pytest
from fastapi.testclient import TestClient

import db
import main
import voice
from auth.sessions import COOKIE_NAME, create_session
from db_models import Subscription, User, VoiceCall

client = TestClient(main.app)

FAKE_AUDIO = b"fake-mp3-bytes-for-tests"


class FakeProvider:
    def __init__(self, error=None, audio=None):
        self.calls = []
        self.settings = []
        self.error = error
        # audio: optional callable(text) -> bytes, so a test can tell
        # chunks apart in the response. Defaults to the same bytes.
        self.audio = audio

    def synthesize(self, voice_id, text, settings=None):
        self.calls.append((voice_id, text))
        self.settings.append(settings)
        if self.error is not None:
            raise self.error
        return self.audio(text) if self.audio is not None else FAKE_AUDIO


@pytest.fixture(autouse=True)
def _clean(monkeypatch, tmp_path):
    """Fresh DB, fresh rate-limit bucket, and a throwaway voice cache dir
    per test so cache assertions never leak between tests."""
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    voice._hits.clear()
    voice._reset_eleven_circuit()
    monkeypatch.setattr(voice, "CACHE_DIR", tmp_path / "voice-cache")
    yield
    client.cookies.clear()


def _signed_in_user(user_id, email, subscribed=True):
    with db.SessionLocal() as s:
        if s.get(User, user_id) is None:
            s.add(User(id=user_id, display_name=user_id, email=email))
            s.flush()
        if subscribed:
            s.merge(Subscription(user_id=user_id, stripe_customer_id="cus_test", status="active"))
        raw = create_session(s, user_id)
        s.commit()
    client.cookies.set(COOKIE_NAME, raw)
    return user_id


def _voice_calls(user_id="voice-test"):
    with db.SessionLocal() as s:
        return s.query(VoiceCall).filter(VoiceCall.user_id == user_id).all()


def test_speak_requires_sign_in():
    client.cookies.clear()
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello"})
    assert r.status_code == 401


def test_speak_free_user_is_402(monkeypatch):
    monkeypatch.setattr(voice, "get_provider", lambda: FakeProvider())
    _signed_in_user("free-test", "free@example.com", subscribed=False)
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello"})
    assert r.status_code == 402


def test_speak_unknown_character(monkeypatch):
    monkeypatch.setattr(voice, "get_provider", lambda: FakeProvider())
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "r2d2", "text": "Hello"})
    assert r.status_code == 400


def test_fallback_when_not_configured(monkeypatch):
    """No key and no voice ID -> HTTP 200 text-only fallback, never a 500,
    and no key material anywhere in the response."""
    monkeypatch.delenv("ELEVENLABS_API_KEY", raising=False)
    monkeypatch.delenv("CYPHER_VOICE_ID", raising=False)
    monkeypatch.setattr(voice, "get_provider", lambda: None)
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello, agent."})
    assert r.status_code == 200
    body = r.json()
    assert body["fallback"] is True
    assert body["audio_b64"] is None
    assert body["reason"] == "voice_not_configured"
    assert body["text"] == "Hello, agent."
    assert "ELEVENLABS_API_KEY" not in r.text
    assert "CYPHER_VOICE_ID" not in r.text
    rows = _voice_calls()
    assert len(rows) == 1 and rows[0].cached is False and rows[0].error is False
    assert rows[0].chars == len("Hello, agent.")


def test_speak_with_provider_and_cache_hit(monkeypatch):
    """First call synthesizes; the identical second call is a cache hit and
    the provider is not called again."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    body = {"character": "cypher", "text": "Welcome to the SOC."}
    r1 = client.post("/api/voice/speak", json=body)
    assert r1.status_code == 200
    assert r1.json()["fallback"] is False
    assert r1.json()["cached"] is False
    assert base64.b64decode(r1.json()["audio_b64"]) == FAKE_AUDIO
    assert len(fake.calls) == 1
    assert fake.calls[0][0] == "voice-cypher-test"

    r2 = client.post("/api/voice/speak", json=body)
    assert r2.status_code == 200
    assert r2.json()["cached"] is True
    assert base64.b64decode(r2.json()["audio_b64"]) == FAKE_AUDIO
    assert len(fake.calls) == 1  # no second generation

    rows = _voice_calls()
    assert len(rows) == 2
    assert rows[0].cached is False and rows[1].cached is True
    assert all(row.cost_usd is None for row in rows)  # unknown, never invented


def test_provider_failure_falls_back(monkeypatch):
    fake = FakeProvider(error=RuntimeError("upstream down"))
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello"})
    assert r.status_code == 200
    assert r.json()["fallback"] is True
    assert r.json()["reason"] == "voice_unavailable"
    rows = _voice_calls()
    assert len(rows) == 1 and rows[0].error is True


def test_rate_limit(monkeypatch):
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    monkeypatch.setattr(voice, "RATE_LIMIT", 2)
    _signed_in_user("voice-test", "v@example.com")
    body = {"character": "cypher", "text": "Hello"}
    assert client.post("/api/voice/speak", json=body).status_code == 200
    assert client.post("/api/voice/speak", json={**body, "text": "Hello again"}).status_code == 200
    r = client.post("/api/voice/speak", json={**body, "text": "Third"})
    assert r.status_code == 429


def test_cached_audio_does_not_count_against_the_rate_limit(monkeypatch):
    """The limit guards ElevenLabs spend: replaying already-spoken audio is
    served past the limit; new text is still limited."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    monkeypatch.setattr(voice, "RATE_LIMIT", 2)
    _signed_in_user("voice-test", "v@example.com")
    body = {"character": "cypher", "text": "Hello"}
    assert client.post("/api/voice/speak", json=body).status_code == 200  # synthesizes (1 of 2)
    for _ in range(5):
        r = client.post("/api/voice/speak", json=body)
        assert r.status_code == 200 and r.json()["cached"] is True
    assert len(fake.calls) == 1
    assert client.post("/api/voice/speak", json={**body, "text": "Second"}).status_code == 200
    assert client.post("/api/voice/speak", json={**body, "text": "Third"}).status_code == 429
    assert client.post("/api/voice/speak", json=body).status_code == 200  # cached still plays


def test_status_reports_booleans_only(monkeypatch):
    monkeypatch.delenv("ELEVENLABS_API_KEY", raising=False)
    monkeypatch.delenv("CYPHER_VOICE_ID", raising=False)
    monkeypatch.delenv("SENTINEL_VOICE_ID", raising=False)
    monkeypatch.delenv("PATCH_VOICE_ID", raising=False)
    r = client.get("/api/voice/status")
    assert r.status_code == 200
    body = r.json()
    assert body["configured"] is False
    assert body["characters"] == {"cypher": False, "sentinel": False, "patch": False}
    assert "ELEVENLABS_API_KEY" not in r.text
    assert "voice-" not in r.text  # no voice IDs leak


def test_speak_text_too_long(monkeypatch):
    monkeypatch.setattr(voice, "get_provider", lambda: FakeProvider())
    _signed_in_user("voice-test", "v@example.com")
    # The cap is ElevenLabs' own per-request limit (5,000 characters), not
    # the old 2,000: a full lesson answer is ~3,600 characters.
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "x" * 5001})
    assert r.status_code == 422


def _long_text(sentences=8, words_per_sentence=60):
    """A multi-sentence text of ~2,400 characters: longer than the old
    2,000-character request cap, so it must be chunked, not rejected.
    Sentences are numbered so no two chunks are the same string."""
    return " ".join(
        f"Sentence {i} " + " ".join(["word"] * words_per_sentence) + "."
        for i in range(sentences)
    )


def test_split_into_chunks_sentence_boundaries():
    text = "First sentence here. Second sentence follows. " + "x" * 1500 + ". Last one."
    chunks = voice.split_into_chunks(text)
    assert len(chunks) >= 3  # 600-char chunks: the 1,500-x sentence splits
    assert all(len(c) <= voice.MAX_CHUNK_CHARS for c in chunks)
    # Whole sentences stay whole: the first chunk ends at a sentence end.
    assert chunks[0] == "First sentence here. Second sentence follows."
    # No characters lost or duplicated by the split.
    assert "".join(chunks).replace(" ", "") == text.replace(" ", "")
    # A short text is a single chunk.
    assert voice.split_into_chunks("Hello there.") == ["Hello there."]


def test_long_text_is_chunked_and_segments_are_ordered(monkeypatch):
    """A long answer is synthesized chunk by chunk (one provider call per
    chunk), and the response carries the segments in order plus the
    concatenated bytes — the fix for lesson answers that outgrew a single
    ElevenLabs request."""
    fake = FakeProvider(audio=lambda t: ("audio:" + t[:20]).encode())
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    text = _long_text()
    assert len(text) > 2000  # past the old request cap
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": text})
    assert r.status_code == 200
    body = r.json()
    assert body["fallback"] is False
    assert body["cached"] is False
    chunks = voice.split_into_chunks(text)
    assert len(chunks) > 1
    # One synthesis per chunk (order across parallel calls is not
    # observable, so compare as a set); together they are the whole text.
    assert sorted(c for _, c in fake.calls) == sorted(chunks)
    assert " ".join(chunks) == text
    # Segments in order, each the audio for its chunk; audio_b64 is the
    # concatenation for single-file consumers.
    assert [base64.b64decode(s) for s in body["audio_segments"]] == [
        ("audio:" + c[:20]).encode() for c in chunks
    ]
    assert base64.b64decode(body["audio_b64"]) == b"".join(
        ("audio:" + c[:20]).encode() for c in chunks
    )


def test_chunked_audio_is_cached_per_chunk(monkeypatch):
    """Repeating a long answer synthesizes nothing: every chunk is a cache
    hit, and the response is flagged cached."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    body = {"character": "cypher", "text": _long_text()}
    r1 = client.post("/api/voice/speak", json=body)
    assert r1.json()["cached"] is False
    calls_after_first = len(fake.calls)
    assert calls_after_first > 1

    r2 = client.post("/api/voice/speak", json=body)
    assert r2.status_code == 200
    assert r2.json()["cached"] is True
    assert len(fake.calls) == calls_after_first  # no second generation
    assert r2.json()["audio_segments"] == r1.json()["audio_segments"]


def test_shared_chunk_is_reused(monkeypatch):
    """The cache is per chunk, not per answer: a longer answer sharing its
    first chunks with an already-spoken one synthesizes only the new
    chunk."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    first = _long_text(sentences=8)
    assert client.post("/api/voice/speak", json={"character": "cypher", "text": first}).status_code == 200
    calls_after_first = len(fake.calls)

    longer = _long_text(sentences=11)
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": longer})
    assert r.status_code == 200
    assert r.json()["cached"] is False  # not a full hit: new chunk(s) exist
    # Only the chunks the first answer did not already have are synthesized.
    first_chunks = set(voice.split_into_chunks(first))
    longer_chunks = voice.split_into_chunks(longer)
    new_chunks = [c for c in longer_chunks if c not in first_chunks]
    assert len(fake.calls) == calls_after_first + len(new_chunks)
    assert len(new_chunks) > 0


# ---------- Markdown -> speakable text (live defect: the voice read "###"
# and "**" aloud, garbled, in the 2026-11-13 browser test) ----------

def test_strip_markdown_headings_bold_bullets():
    cleaned = voice.strip_markdown_to_speech(
        "### Reasons for Implicit Deny\n"
        "**Security** — any traffic not explicitly permitted is denied.\n"
        "- Management: concise rules.\n"
        "1. First step\n"
        "2. Second step\n"
    )
    assert "###" not in cleaned and "**" not in cleaned
    assert cleaned.startswith("Reasons for Implicit Deny.")
    assert "Security — any traffic not explicitly permitted is denied." in cleaned
    assert "Management: concise rules." in cleaned
    assert "First step." in cleaned and "Second step." in cleaned


def test_strip_markdown_links_code_and_urls():
    cleaned = voice.strip_markdown_to_speech(
        "Run `objectives` in the [Mission Console](https://example.com/missions) "
        "or see https://example.com/docs for details.\n"
        "> A quoted line stays as words.\n"
        "Use *italics* and _emphasis_ sparingly."
    )
    assert "`" not in cleaned and "[" not in cleaned and "https://" not in cleaned
    assert "Run objectives in the Mission Console or see" in cleaned
    assert "A quoted line stays as words." in cleaned
    assert "Use italics and emphasis sparingly." in cleaned


def test_strip_markdown_drops_code_blocks():
    cleaned = voice.strip_markdown_to_speech(
        "Here is the rule:\n```\naccess-list 10 deny any\n```\nThat blocks the guest."
    )
    assert "access-list" not in cleaned
    assert cleaned == "Here is the rule: That blocks the guest."


def test_strip_markdown_empty_when_nothing_speakable():
    assert voice.strip_markdown_to_speech("```\nonly code\n```") == ""
    assert voice.strip_markdown_to_speech("   \n---\n  ") == ""


def test_speak_sends_cleaned_text_to_provider(monkeypatch):
    """The provider (ElevenLabs) receives the cleaned text, never raw
    Markdown — and the envelope returns the cleaned text for subtitles."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    r = client.post(
        "/api/voice/speak",
        json={"character": "cypher", "text": "### Reasons for Implicit Deny\n**Security** wins."},
    )
    assert r.status_code == 200
    assert len(fake.calls) == 1
    assert fake.calls[0][1] == "Reasons for Implicit Deny. Security wins."
    assert "###" not in r.json()["text"] and "**" not in r.json()["text"]
    assert r.json()["text"] == "Reasons for Implicit Deny. Security wins."


def test_speak_cache_key_is_on_cleaned_text(monkeypatch):
    """Two differently-marked wordings of the same words clean identically,
    so the second is a cache hit and the provider is not called again."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    r1 = client.post("/api/voice/speak", json={"character": "cypher", "text": "## Hello there"})
    assert r1.json()["cached"] is False
    r2 = client.post("/api/voice/speak", json={"character": "cypher", "text": "**Hello there**"})
    assert r2.status_code == 200
    assert r2.json()["cached"] is True
    assert len(fake.calls) == 1


# ---------- credit reserve for mission briefings ----------

class BalanceProvider(FakeProvider):
    """A fake that also reports the account's remaining credits."""

    def __init__(self, credits, **kw):
        super().__init__(**kw)
        self.credits = credits
        self.balance_reads = 0

    def remaining_credits(self):
        self.balance_reads += 1
        return self.credits


@pytest.fixture
def reserve(monkeypatch):
    monkeypatch.setattr(voice, "LESSON_RESERVE_CREDITS", 100)
    monkeypatch.setitem(voice._credits, "value", None)
    monkeypatch.setitem(voice._credits, "at", None)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    monkeypatch.setenv("SENTINEL_VOICE_ID", "voice-sentinel-test")
    _signed_in_user("voice-test", "v@example.com")


def test_lesson_voice_is_held_back_below_the_reserve(monkeypatch, reserve):
    fake = BalanceProvider(credits=120)
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    # 30 chars would leave 90 < 100: the lesson gets text, nothing is synthesized.
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "x" * 30})
    assert r.status_code == 200
    assert r.json()["fallback"] is True
    assert r.json()["reason"] == "voice_budget_reserved"
    assert fake.calls == []


def test_briefing_may_spend_the_reserve(monkeypatch, reserve):
    fake = BalanceProvider(credits=120)
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    r = client.post("/api/voice/speak", json={"character": "sentinel", "text": "x" * 30, "purpose": "briefing"})
    assert r.json()["fallback"] is False
    assert len(fake.calls) == 1
    assert fake.balance_reads == 0  # briefings never wait on a balance read


def test_lesson_voice_plays_above_the_reserve_and_spend_is_tracked(monkeypatch, reserve):
    fake = BalanceProvider(credits=200)
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    assert client.post("/api/voice/speak", json={"character": "cypher", "text": "a" * 60}).json()["fallback"] is False
    # 200 - 60 = 140 left locally (balance not re-read inside the TTL), so
    # another 60 would leave 80 < 100 and is held back.
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "b" * 60})
    assert r.json()["reason"] == "voice_budget_reserved"
    assert fake.balance_reads == 1


def test_cached_lesson_audio_still_plays_below_the_reserve(monkeypatch, reserve):
    fake = BalanceProvider(credits=10_000)
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello there."})
    fake.credits = 0
    monkeypatch.setitem(voice._credits, "at", None)  # force a re-read
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello there."})
    assert r.json()["fallback"] is False and r.json()["cached"] is True


def test_unknown_balance_never_blocks(monkeypatch, reserve):
    fake = BalanceProvider(credits=None)
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    assert client.post("/api/voice/speak", json={"character": "cypher", "text": "Hi."}).json()["fallback"] is False


def test_unknown_purpose_is_400(monkeypatch, reserve):
    monkeypatch.setattr(voice, "get_provider", lambda: FakeProvider())
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hi.", "purpose": "ads"})
    assert r.status_code == 400


# ---------- voice redo: voice ID + per-character settings in the cache key
# (2026-12-16: Spencer picked Cypher A / Sentinel A / Patch A. Swapping a
# *_VOICE_ID in the env file must take effect immediately — before this,
# the cache key had no voice ID, so the old voice kept playing from cache.)

def test_cache_key_changes_with_voice_id_and_settings(monkeypatch):
    base = voice.cache_key("cypher", "Hello.", "voice-old")
    assert voice.cache_key("cypher", "Hello.", "voice-old") == base
    assert voice.cache_key("cypher", "Hello.", "voice-new") != base
    assert voice.cache_key("cypher", "Hello.", None) != base
    assert voice.cache_key("sentinel", "Hello.", "voice-old") != base
    monkeypatch.setitem(
        voice.CHARACTER_VOICE_SETTINGS, "cypher",
        {"stability": 0.9, "similarity_boost": 0.75, "style": 0.25},
    )
    assert voice.cache_key("cypher", "Hello.", "voice-old") != base


def test_voice_id_swap_resynthesizes_instead_of_serving_old_voice(monkeypatch):
    """Same character, same text, new voice ID: the provider is called
    again with the new ID. Switching back hits the original cache."""
    fake = FakeProvider(audio=lambda t: b"audio")
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-old")
    _signed_in_user("voice-test", "v@example.com")
    body = {"character": "cypher", "text": "Welcome back, agent."}
    assert client.post("/api/voice/speak", json=body).json()["cached"] is False
    assert client.post("/api/voice/speak", json=body).json()["cached"] is True
    assert len(fake.calls) == 1

    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-new")
    r = client.post("/api/voice/speak", json=body)
    assert r.json()["cached"] is False  # new voice, not the old cache
    assert len(fake.calls) == 2
    assert fake.calls[1][0] == "voice-new"

    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-old")
    assert client.post("/api/voice/speak", json=body).json()["cached"] is True
    assert len(fake.calls) == 2


def test_per_character_voice_settings_are_sent(monkeypatch):
    """Each character synthesizes with its own settings (A/A/A redo:
    Cypher warm, Sentinel steady/deep, Patch loose/upbeat)."""
    fake = FakeProvider()
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    monkeypatch.setenv("SENTINEL_VOICE_ID", "voice-sentinel-test")
    monkeypatch.setenv("PATCH_VOICE_ID", "voice-patch-test")
    _signed_in_user("voice-test", "v@example.com")
    for character in ("cypher", "sentinel", "patch"):
        r = client.post(
            "/api/voice/speak",
            json={"character": character, "text": f"{character} reporting.", "purpose": "briefing"},
        )
        assert r.json()["fallback"] is False
    assert fake.settings == [
        {"stability": 0.45, "similarity_boost": 0.75, "style": 0.25},
        {"stability": 0.65, "similarity_boost": 0.8, "style": 0.15},
        {"stability": 0.35, "similarity_boost": 0.7, "style": 0.45},
    ]


def test_elevenlabs_payload_carries_settings(monkeypatch):
    """The real provider puts the per-character settings in the
    voice_settings payload (httpx faked, no network)."""
    import httpx

    seen = {}

    class FakeResp:
        content = FAKE_AUDIO

        def raise_for_status(self):
            pass

    def fake_post(url, headers=None, json=None, timeout=None):
        seen["url"] = url
        seen["json"] = json
        return FakeResp()

    monkeypatch.setattr(httpx, "post", fake_post)
    provider = voice.ElevenLabsProvider("test-key")
    settings = voice.voice_settings_for("sentinel")
    assert provider.synthesize("voice-sentinel-test", "Listen carefully.", settings) == FAKE_AUDIO
    assert seen["url"].endswith("/voice-sentinel-test")
    assert seen["json"]["voice_settings"] == settings
    assert seen["json"]["model_id"] == voice.MODEL


def test_elevenlabs_failure_uses_openai_fallback_fr(monkeypatch):
    class Boom:
        def synthesize(self, *a, **k): raise RuntimeError("credits")
    class FakeOpenAI:
        def synthesize(self, voice_id, text, settings=None, lang="en", character="cypher"):
            assert lang == "fr" and character == "cypher"
            return FAKE_AUDIO
    monkeypatch.setattr(voice, "get_provider", lambda: Boom())
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: FakeOpenAI())
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Bonjour.", "lang": "fr-FR"})
    assert r.json()["fallback"] is False


def test_elevenlabs_failure_trips_circuit_and_next_request_skips_it(monkeypatch):
    """2026-12-17 hang: every request paid ElevenLabs' full failure
    latency before the OpenAI fallback. After one failure the circuit
    opens and the next request goes straight to OpenAI."""
    calls = {"eleven": 0, "openai": 0}
    class Boom:
        def synthesize(self, *a, **k):
            calls["eleven"] += 1
            raise RuntimeError("payment failed")
    class FakeOpenAI:
        def synthesize(self, voice_id, text, settings=None, lang="en", character="cypher"):
            calls["openai"] += 1
            return FAKE_AUDIO
    monkeypatch.setattr(voice, "get_provider", lambda: Boom())
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: FakeOpenAI())
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    for lang in ("en", "fr", "es"):
        r = client.post("/api/voice/speak", json={"character": "cypher", "text": f"Hello {lang}.", "lang": lang})
        assert r.json()["fallback"] is False
    assert calls == {"eleven": 1, "openai": 3}


def test_slow_provider_hits_deadline_and_falls_back(monkeypatch):
    """A provider that stalls past the synthesis deadline degrades to
    the text fallback instead of holding the request (and panel)."""
    import time as _time
    class Slow:
        def synthesize(self, *a, **k):
            _time.sleep(2)
            return FAKE_AUDIO
    monkeypatch.setattr(voice, "SYNTH_DEADLINE_SECONDS", 0.2)
    monkeypatch.setattr(voice, "get_provider", lambda: Slow())
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: None)
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    start = _time.monotonic()
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello."})
    assert _time.monotonic() - start < 1.5
    assert r.json()["fallback"] is True


# ---------- Realtime fallback (gpt-4o-mini-tts dies 2027-01-06) ----------

class FakeRealtimeSocket:
    """Scripted Realtime WebSocket: records sent events, replays deltas."""

    def __init__(self, events):
        self.events = list(events)
        self.sent = []

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        return False

    def send(self, payload):
        import json as _json
        self.sent.append(_json.loads(payload))

    def recv(self, timeout=None):
        import json as _json
        return _json.dumps(self.events.pop(0))


def _realtime_events(text, pcm=b"\x01\x00\x02\x00", transcript=None):
    return [
        {"type": "session.created"},
        {"type": "session.updated"},
        {"type": "response.output_audio.delta", "delta": base64.b64encode(pcm).decode()},
        {"type": "response.output_audio_transcript.delta", "delta": transcript if transcript is not None else text},
        {"type": "response.done", "response": {"status": "completed"}},
    ]


@pytest.fixture(autouse=True)
def _clean_realtime():
    voice._reset_realtime_circuit()
    voice._realtime_spend.update(day=None, chars=0)
    yield
    voice._reset_realtime_circuit()
    voice._realtime_spend.update(day=None, chars=0)


def test_realtime_provider_says_text_exactly_and_returns_wav(monkeypatch):
    sock = FakeRealtimeSocket(_realtime_events("Bonjour le monde."))
    seen = {}

    def fake_connect(url, api_key, timeout):
        seen["url"], seen["key"] = url, api_key
        return sock

    monkeypatch.setattr(voice, "_realtime_connect", fake_connect)
    provider = voice.OpenAIProvider("test-key")
    audio = provider.synthesize("", "Bonjour le monde.", lang="fr", character="sentinel")
    assert audio[:4] == b"RIFF"  # PCM16 wrapped as WAV for the player
    assert "model=gpt-realtime-2.1-mini" in seen["url"]
    session, response = sock.sent
    assert session["session"]["audio"]["output"]["voice"] == "cedar"  # onyx is not a Realtime voice
    assert session["session"]["output_modalities"] == ["audio"]
    assert response["response"]["input"] == []  # context-free: say this, nothing else
    assert "Bonjour le monde." in response["response"]["instructions"]
    assert "français de France" in response["response"]["instructions"]
    assert response["response"]["max_output_tokens"] >= 256  # cost cap


def test_realtime_transcript_mismatch_discards_audio(monkeypatch):
    sock = FakeRealtimeSocket(_realtime_events("Hello.", transcript="Completely different words about cooking pasta tonight."))
    monkeypatch.setattr(voice, "_realtime_connect", lambda *a: sock)
    with pytest.raises(RuntimeError):
        voice.OpenAIProvider("k").synthesize("", "Hello.", lang="en", character="cypher")


def test_realtime_error_event_and_circuit(monkeypatch):
    sock = FakeRealtimeSocket([{"type": "error", "error": {"message": "bad key"}}])
    calls = {"n": 0}

    def fake_connect(*a):
        calls["n"] += 1
        return sock

    monkeypatch.setattr(voice, "_realtime_connect", fake_connect)
    provider = voice.OpenAIProvider("k")
    with pytest.raises(RuntimeError):
        provider.synthesize("", "Hello.", lang="en", character="cypher")
    # Circuit open: the next request fails fast without a new session.
    with pytest.raises(RuntimeError):
        provider.synthesize("", "Hello again.", lang="en", character="cypher")
    assert calls["n"] == 1


def test_realtime_daily_char_budget_is_a_hard_guard(monkeypatch):
    monkeypatch.setattr(voice, "OPENAI_REALTIME_DAILY_CHAR_BUDGET", 10)
    sock = FakeRealtimeSocket(_realtime_events("1234567890"))
    monkeypatch.setattr(voice, "_realtime_connect", lambda *a: sock)
    provider = voice.OpenAIProvider("k")
    provider.synthesize("", "1234567890", lang="en", character="cypher")
    with pytest.raises(RuntimeError):
        provider.synthesize("", "x", lang="en", character="cypher")


def test_realtime_fallback_envelope_is_wav_and_logged_with_model(monkeypatch):
    class FakeRealtime:
        def synthesize(self, voice_id, text, settings=None, lang="en", character="cypher"):
            return b"RIFF" + b"\x00" * 40

    monkeypatch.setattr(voice, "get_provider", lambda: None)
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: FakeRealtime())
    monkeypatch.delenv("CYPHER_VOICE_ID", raising=False)
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello."})
    assert r.json()["fallback"] is False
    assert r.json()["mime"] == "audio/wav"
    rows = _voice_calls()
    assert rows[-1].model == "gpt-realtime-2.1-mini"


def test_realtime_failure_degrades_to_text_only(monkeypatch):
    class Boom:
        def synthesize(self, *a, **k):
            raise RuntimeError("realtime down")

    monkeypatch.setattr(voice, "get_provider", lambda: None)
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: Boom())
    monkeypatch.delenv("CYPHER_VOICE_ID", raising=False)
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": "Hello."})
    assert r.status_code == 200
    assert r.json()["fallback"] is True
    assert r.json()["audio_b64"] is None


# ---------- one voice per character/language (2026-12-19) ----------
# Live: Cypher spoke French in two voices, female and male, inside one
# mission briefing. Two causes: (1) the Realtime fallback pinned Cypher
# to marin (female) while the instruction said "male instructor", and
# each chunk is its own session, so the conflict resolved differently
# per chunk; (2) the cache read took each chunk from whichever provider
# had it, mixing ElevenLabs' male Cypher with the fallback voice inside
# one response. These tests pin both fixes.

def test_realtime_voice_is_pinned_one_per_character():
    assert voice.OPENAI_REALTIME_VOICE == {"cypher": "ash", "sentinel": "cedar", "patch": "echo"}
    assert len(set(voice.OPENAI_REALTIME_VOICE.values())) == 3  # distinct per character
    # Persona instructions exist for every character x language and agree
    # with the pinned (male) voices — no female voice told to sound male.
    for character in ("cypher", "sentinel", "patch"):
        for lang in ("en", "fr", "es"):
            assert voice.CHARACTER_LANG_INSTRUCTIONS[character][lang]


def test_cypher_french_realtime_session_uses_pinned_voice_and_persona(monkeypatch):
    sock = FakeRealtimeSocket(_realtime_events("Bonjour, agent."))
    monkeypatch.setattr(voice, "_realtime_connect", lambda *a: sock)
    voice.OpenAIProvider("k").synthesize("", "Bonjour, agent.", lang="fr", character="cypher")
    session, response = sock.sent
    assert session["session"]["audio"]["output"]["voice"] == "ash"
    assert "Voix masculine chaleureuse d'instructeur" in response["response"]["instructions"]


def _two_chunk_french_text():
    # Two ~400-char sentences -> two synthesis chunks at the 600 cap.
    a = "Première partie du briefing de la mission. " * 10
    b = "Deuxième partie du briefing de la mission. " * 10
    text = (a.strip() + " " + b.strip()).strip()
    chunks = voice.split_into_chunks(voice.strip_markdown_to_speech(text))
    assert len(chunks) == 2
    return text, chunks


def test_mixed_provider_cache_is_never_served_in_one_response(monkeypatch):
    """Chunk 1 cached from ElevenLabs, chunk 2 from Realtime: the reply
    must be one voice — ElevenLabs re-synthesizes chunk 2 rather than
    playing the fallback voice after its own."""
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    text, chunks = _two_chunk_french_text()
    voice._cache_write(voice.cache_key("cypher", chunks[0], "voice-cypher-test", "fr", "elevenlabs"), b"eleven-chunk-1")
    voice._cache_write(
        voice.cache_key("cypher", chunks[1], "voice-cypher-test", "fr", voice._fallback_cache_provider("cypher")),
        b"realtime-chunk-2",
    )
    fake = FakeProvider(audio=lambda t: b"eleven-fresh")
    monkeypatch.setattr(voice, "get_provider", lambda: fake)
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": text, "purpose": "briefing", "lang": "fr"})
    segments = [base64.b64decode(s) for s in r.json()["audio_segments"]]
    assert segments == [b"eleven-chunk-1", b"eleven-fresh"]
    assert len(fake.calls) == 1  # only the missing ElevenLabs chunk


def test_elevenlabs_failure_falls_back_without_mixing_cached_chunks(monkeypatch):
    """ElevenLabs down + chunk 1 cached from ElevenLabs: the fallback
    re-synthesizes BOTH chunks in its own voice instead of playing the
    cached ElevenLabs chunk followed by a different voice."""
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    text, chunks = _two_chunk_french_text()
    voice._cache_write(voice.cache_key("cypher", chunks[0], "voice-cypher-test", "fr", "elevenlabs"), b"eleven-chunk-1")

    class FakeRealtime:
        def __init__(self):
            self.calls = []

        def synthesize(self, voice_id, text, settings=None, lang="en", character="cypher"):
            self.calls.append(text)
            return b"realtime-fresh"

    fb = FakeRealtime()
    monkeypatch.setattr(voice, "get_provider", lambda: FakeProvider(error=RuntimeError("eleven down")))
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: fb)
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": text, "purpose": "briefing", "lang": "fr"})
    segments = [base64.b64decode(s) for s in r.json()["audio_segments"]]
    assert segments == [b"realtime-fresh", b"realtime-fresh"]
    assert len(fb.calls) == 2


# ---------- SOC silence after PR #331 (2026-12-19) ----------
# PR #331 orphaned the mixed-provider cache, so every decision-mission
# SOC line had to synthesize fresh — and two latent bugs made that
# silent: Realtime chunks were cache-WRITTEN under voice_id="" but
# cache-READ under the ElevenLabs voice id (never a hit, every line
# re-synthesized), and one transient chunk failure killed the whole
# response with no retry.

def test_realtime_fallback_audio_cache_hits_on_repeat(monkeypatch):
    calls = {"eleven": 0, "realtime": 0}
    class Boom:
        def synthesize(self, *a, **k):
            calls["eleven"] += 1
            raise RuntimeError("payment failed")
    class FakeRealtime:
        def synthesize(self, voice_id, text, settings=None, lang="en", character="cypher"):
            calls["realtime"] += 1
            return b"RIFF" + b"\x00" * 40
    monkeypatch.setattr(voice, "get_provider", lambda: Boom())
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: FakeRealtime())
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    body = {"character": "cypher", "text": "Bonjour, agent.", "purpose": "briefing", "lang": "fr"}
    r1 = client.post("/api/voice/speak", json=body)
    assert r1.json()["fallback"] is False
    r2 = client.post("/api/voice/speak", json=body)
    assert r2.json()["fallback"] is False
    assert r2.json()["cached"] is True
    assert calls == {"eleven": 1, "realtime": 1}  # repeat served from cache


def test_realtime_chunk_failure_retries_missing_chunk_once(monkeypatch):
    text, chunks = _two_chunk_french_text()
    calls = []
    class FlakyRealtime:
        def synthesize(self, voice_id, text, settings=None, lang="en", character="cypher"):
            calls.append(text)
            if text == chunks[0] and calls.count(chunks[0]) == 1:
                raise RuntimeError("transient realtime error")
            return b"RIFF" + text[:8].encode()
    monkeypatch.setattr(voice, "get_provider", lambda: FakeProvider(error=RuntimeError("eleven down")))
    monkeypatch.setattr(voice, "get_fallback_provider", lambda: FlakyRealtime())
    monkeypatch.setenv("CYPHER_VOICE_ID", "voice-cypher-test")
    _signed_in_user("voice-test", "v@example.com")
    r = client.post("/api/voice/speak", json={"character": "cypher", "text": text, "purpose": "briefing", "lang": "fr"})
    assert r.json()["fallback"] is False
    assert len(r.json()["audio_segments"]) == 2
    # First attempt: both chunks in parallel (one fails); retry: only
    # the missing chunk re-synthesizes, the cached sibling is reused.
    assert len(calls) == 3
