"""Character voices via ElevenLabs (Cyber Missions Phase 2 — Cypher first).

Backend-only: the ElevenLabs key lives only here (env var ELEVENLABS_API_KEY)
and per-character voice IDs come from CYPHER_VOICE_ID / SENTINEL_VOICE_ID /
PATCH_VOICE_ID. The browser never sees a key or a voice ID — it sends
{character, text} and gets audio back (base64 MP3) or a text-only fallback.

Design (all three characters are wired: Cypher instructs and reads
lessons, Sentinel and Patch speak their mission-briefing turns):
- POST /voice/speak — auth + subscription gate (same as the AI tutor: voice
  spends real money, so it is a subscriber benefit, 402 for free users) +
  per-user rate limit, then the provider. Identical text is never
  regenerated: a disk cache keyed by character + voice ID + model +
  voice settings + text hash serves repeats (mission briefings are reused
  constantly), so swapping a character's voice ID in the env file takes
  effect immediately instead of replaying the old voice from cache.
  Long answers are
  split into sentence-boundary chunks (see split_into_chunks) and each
  chunk is synthesized — and cached — separately, so a whole lesson
  answer speaks instead of hitting one request's character limit or the
  call timeout; the response carries the chunks in order (audio_segments)
  plus the concatenated bytes (audio_b64) for single-file consumers.
- GET /voice/status — which characters have a voice configured (no key
  material, no voice IDs — just booleans the UI uses to show/hide Listen).
- No key or no voice ID for the character -> HTTP 200 text-only fallback
  ({audio_b64: null, fallback: true}), never a 500. A provider failure
  degrades the same way. The frontend shows the subtitles either way.
- Usage is logged to voice_calls (character, model, char count, cached,
  error) for cost-per-student measurement. cost_usd stays None ("unknown"):
  ElevenLabs pricing is plan-dependent and no list price is asserted here —
  chars + model let the cost be computed from the account's own plan.
- The request text is never stored: the DB row holds only the char count,
  and the cache file is named by hash. English first; the model
  (eleven_multilingual_v2) also covers French and Haitian Creole later.
"""
from __future__ import annotations

import difflib
import hashlib
import io
import json
import logging
import os
import re
import threading
import time
import unicodedata
import wave
from datetime import date
from collections import defaultdict, deque
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FuturesTimeoutError
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field

from auth.deps import require_user_id, resolve_user_id
from billing import is_subscribed, voice_blocked_by_school

log = logging.getLogger("voice")


def _load_dotenv(path: Path = Path(__file__).with_name(".env")) -> None:
    """Minimal backend/.env loader for local dev; real env vars always win."""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


_load_dotenv()
router = APIRouter()

MODEL = os.getenv("ELEVENLABS_MODEL", "eleven_multilingual_v2")
ELEVENLABS_URL = "https://api.elevenlabs.io/v1/text-to-speech"
RATE_LIMIT = int(os.getenv("VOICE_RATE_LIMIT", "30"))  # generations per window per user
RATE_WINDOW = int(os.getenv("VOICE_RATE_WINDOW", "3600"))  # seconds
#: Longest text one /voice/speak request accepts. This is ElevenLabs' own
#: per-request limit (5,000 characters), not ours: a full lesson answer
#: can be ~3,600 characters, and it is split into synthesis chunks below,
#: so the request cap must admit the whole answer. Was 2,000 — a 900-token
#: tutor answer would have been rejected with 422 at the speak step.
MAX_TEXT_CHARS = 5000

#: Longest text in one synthesis chunk. Smaller chunks synthesize
#: materially faster per request (2026-12-17 live: 1,000-char chunks
#: through the ElevenLabs->OpenAI serial fallback left the panel on
#: "Getting your explanation ready…" for minutes in EN/FR/ES alike);
#: 600 keeps each provider call short and the chunks run in parallel.
MAX_CHUNK_CHARS = 600

#: Max synthesis requests in flight for one answer. All chunks of a
#: typical answer go at once, so wall time is one chunk's latency,
#: not a queue of waves.
MAX_CHUNK_WORKERS = 6

#: Hard wall-clock budget for one provider attempt (all chunks).
#: httpx timeouts alone stacked: credits read 10 s + ElevenLabs 30 s
#: + OpenAI 60 s, with no frontend deadline at all. A provider that
#: misses this budget degrades to the next provider / text fallback
#: instead of holding the panel indefinitely.
#: 25 s, not 40: ElevenLabs then the Realtime fallback run sequentially
#: inside one request, and the frontend aborts the speak fetch at 55 s
#: (SPEAK_TIMEOUT_MS in src/api/voice.js). Two 40 s attempts could never
#: both finish inside that window, so a slow ElevenLabs failure plus a
#: working fallback still arrived as silence (2026-12-19 SOC room).
SYNTH_DEADLINE_SECONDS = float(os.getenv("VOICE_SYNTH_DEADLINE_SECONDS", "25"))
ELEVENLABS_TIMEOUT = float(os.getenv("ELEVENLABS_TIMEOUT", "20"))
OPENAI_REALTIME_TIMEOUT = float(os.getenv("OPENAI_REALTIME_TIMEOUT", os.getenv("OPENAI_TTS_TIMEOUT", "35")))
#: After an ElevenLabs synthesis failure (payment/credits/outage),
#: skip it for this long and go straight to OpenAI — otherwise every
#: single request pays the full ElevenLabs failure latency first.
ELEVENLABS_CIRCUIT_SECONDS = float(os.getenv("ELEVENLABS_CIRCUIT_SECONDS", "600"))

#: Credits kept back for mission briefings. Lesson read-aloud (the tutor's
#: long answers, read by Cypher) is what drains the ElevenLabs balance; on
#: 2026-11-16 it used the whole monthly quota and Sentinel's and Patch's
#: briefing lines, never generated before, fell silent. Once the account's
#: remaining credits would drop below this reserve, lesson requests stop
#: synthesizing new audio (cached audio still plays; the learner gets the
#: text) and the reserve stays for briefings. 0 turns the reserve off.
#: With eleven_multilingual_v2 one character costs one credit.
LESSON_RESERVE_CREDITS = int(os.getenv("VOICE_LESSON_RESERVE_CREDITS", "3000"))
#: How long a balance read from ElevenLabs is trusted before re-reading it.
#: Between reads, credits spent here are subtracted locally.
CREDITS_TTL = 300  # seconds

#: What a /voice/speak request is for. Briefings are protected by the reserve.
PURPOSES = ("lesson", "briefing")
LANGS = ("en", "fr", "es")
# Working fallback when ElevenLabs is out of credits / payment failed
# (2026-12-17: tutor showed "Voice unavailable"): OpenAI, key already on
# the backend for the tutor. Native-accent instructions per language;
# commands stay English (Spencer: only commands are not translated).
# Migrated 2026-12-19 ahead of the 2027-01-06 shutdown of
# gpt-4o-mini-tts / tts-1 / tts-1-hd: the replacement OpenAI names,
# gpt-realtime-2.1-mini, is NOT supported on /v1/audio/speech, so the
# fallback now opens a short-lived Realtime API WebSocket session per
# chunk, asks for a context-free response that says the text exactly,
# collects the 24 kHz PCM16 audio deltas and wraps them as WAV.
# A legacy OPENAI_TTS_MODEL pin naming a dying speech model is ignored
# (it would break on 2027-01-06); only a gpt-realtime* value is honoured.
_legacy_tts_model = os.getenv("OPENAI_TTS_MODEL", "")
OPENAI_REALTIME_MODEL = os.getenv("OPENAI_REALTIME_MODEL") or (
    _legacy_tts_model if _legacy_tts_model.startswith("gpt-realtime") else "gpt-realtime-2.1-mini"
)
#: Voices the Realtime API accepts (onyx, the old Sentinel speech voice,
#: is not one of them — Sentinel maps to cedar).
REALTIME_VOICES = {"alloy", "ash", "ballad", "coral", "echo", "sage", "shimmer", "verse", "marin", "cedar"}
#: ONE pinned fallback voice per character, in every language, code-side
#: only — deliberately NOT env-overridable (2026-12-19 live: Cypher spoke
#: French in two voices, female and male, inside one mission). Cypher was
#: pinned to marin, a female voice, while the instruction below told the
#: model to sound like a warm male instructor; each chunk is its own
#: Realtime session, so the model resolved that conflict differently per
#: chunk. ash is a warm male voice matching Cypher's designed ElevenLabs
#: voice; cedar (deep male) is Sentinel, echo (casual male) is Patch.
#: The voice is part of the fallback cache namespace, so this pin change
#: orphans every marin-era cached chunk instead of replaying it.
OPENAI_REALTIME_VOICE = {"cypher": "ash", "sentinel": "cedar", "patch": "echo"}
#: Cost guards for the Realtime fallback (audio output is billed per
#: token, ~$20/1M for gpt-realtime-2.1-mini): a hard daily character
#: budget across all users, on top of the per-user rate limit and the
#: per-response max_output_tokens cap in the provider. 50k characters is
#: roughly an hour of speech a day — far above current fallback use,
#: low enough that a runaway loop costs dollars, not hundreds. 0 = off.
OPENAI_REALTIME_DAILY_CHAR_BUDGET = int(os.getenv("OPENAI_REALTIME_DAILY_CHAR_BUDGET", "50000"))
#: After a Realtime failure, skip it for this long and degrade straight
#: to text-only instead of paying the failure latency on every request.
OPENAI_REALTIME_CIRCUIT_SECONDS = float(os.getenv("OPENAI_REALTIME_CIRCUIT_SECONDS", "600"))
#: Per-character delivery instruction per language. It must AGREE with
#: the pinned voice above (all three characters are male voices on both
#: providers) and with the character's persona — one shared "male
#: instructor" line previously described Sentinel and Patch too, and
#: contradicted Cypher's then-female fallback voice (see above).
CHARACTER_LANG_INSTRUCTIONS = {
    "cypher": {
        "en": "Warm, friendly male instructor voice, clear North American English.",
        "fr": "Voix masculine chaleureuse d'instructeur, français de France natif (fr-FR). Les commandes techniques restent en anglais.",
        "es": "Voz masculina cálida de instructor, español nativo neutro. Los comandos técnicos quedan en inglés.",
    },
    "sentinel": {
        "en": "Deep, authoritative male commander voice, clear North American English.",
        "fr": "Voix masculine grave et autoritaire de commandant, français de France natif (fr-FR). Les commandes techniques restent en anglais.",
        "es": "Voz masculina grave y autoritaria de comandante, español neutro nativo. Los comandos técnicos quedan en inglés.",
    },
    "patch": {
        "en": "Upbeat, casual male engineer voice, clear North American English.",
        "fr": "Voix masculine enjouée et décontractée d'ingénieur, français de France natif (fr-FR). Les commandes techniques restent en anglais.",
        "es": "Voz masculina alegre y desenfadada de ingeniero, español neutro nativo. Los comandos técnicos quedan en inglés.",
    },
}

#: Character -> env var holding that character's ElevenLabs voice ID.
CHARACTER_VOICE_ENV = {
    "cypher": "CYPHER_VOICE_ID",
    "sentinel": "SENTINEL_VOICE_ID",
    "patch": "PATCH_VOICE_ID",
}

#: Per-character ElevenLabs voice settings (2026-12-16 voice redo, Spencer
#: picked the A/A/A trio: Cypher warm/friendly instructor, Sentinel deep
#: authoritative commander, Patch upbeat casual engineer). Stability is
#: delivery consistency, similarity_boost is closeness to the designed
#: voice, style exaggerates the character. The settings are part of the
#: cache key, so tuning them here re-synthesizes instead of replaying
#: audio generated with the old settings.
CHARACTER_VOICE_SETTINGS = {
    "cypher": {"stability": 0.45, "similarity_boost": 0.75, "style": 0.25},
    "sentinel": {"stability": 0.65, "similarity_boost": 0.8, "style": 0.15},
    "patch": {"stability": 0.35, "similarity_boost": 0.7, "style": 0.45},
}

#: Disk cache for generated audio. Identical briefings are re-spoken often;
#: the cache means they are generated once. Default lives next to this file
#: and is never committed (see .gitignore — backend/.voice-cache/).
CACHE_DIR = Path(os.getenv("VOICE_CACHE_DIR", Path(__file__).with_name(".voice-cache")))
CACHE_MAX_BYTES = int(os.getenv("VOICE_CACHE_MAX_MB", "200")) * 1024 * 1024


def voice_id_for(character: str) -> Optional[str]:
    return os.getenv(CHARACTER_VOICE_ENV[character]) or None


def voice_settings_for(character: str) -> dict:
    return CHARACTER_VOICE_SETTINGS[character]


def cache_key(character: str, text: str, voice_id: Optional[str] = None, lang: str = "en", provider: str = "elevenlabs") -> str:
    """Cache identity of one synthesized chunk.

    The voice ID is in the key: without it, swapping a character's
    *_VOICE_ID in the env file kept serving the OLD voice from cache
    (the 2026-12-16 redo trap). The settings fingerprint is in the key
    for the same reason. A missing voice ID keys as empty, so audio
    cached under a configured voice is never served as some other
    (unconfigured) voice.
    """
    settings = voice_settings_for(character)
    fingerprint = ",".join(f"{k}={settings[k]}" for k in sorted(settings))
    raw = f"{provider}|{lang}|{character}|{voice_id or ''}|{MODEL}|{fingerprint}|{text}"
    return hashlib.sha256(raw.encode()).hexdigest()


def split_into_chunks(text: str) -> list[str]:
    """Split speakable text into synthesis chunks of at most
    MAX_CHUNK_CHARS, at sentence boundaries.

    One ElevenLabs request per chunk: a whole long answer in one request
    would exceed the provider's per-request limit and the 30 s call
    timeout, so the answer is spoken chunk by chunk and the frontend plays
    the chunks in order. Joining the chunks with a single space reproduces
    the input (modulo whitespace), so no words are lost or reordered.
    """
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    chunks: list[str] = []
    current = ""

    def flush() -> None:
        nonlocal current
        if current:
            chunks.append(current)
            current = ""

    for sentence in sentences:
        sentence = sentence.strip()
        if not sentence:
            continue
        if len(sentence) > MAX_CHUNK_CHARS:
            # One over-long sentence (a URL, a run-on): flush what precedes
            # it, then hard-split it at the cap, preferring a word boundary
            # over a mid-word cut.
            flush()
            while len(sentence) > MAX_CHUNK_CHARS:
                cut = sentence.rfind(" ", 0, MAX_CHUNK_CHARS)
                cut = cut if cut > 0 else MAX_CHUNK_CHARS
                chunks.append(sentence[:cut].strip())
                sentence = sentence[cut:].strip()
            current = sentence
            continue
        if current and len(current) + 1 + len(sentence) > MAX_CHUNK_CHARS:
            flush()
        current = f"{current} {sentence}" if current else sentence
    flush()
    return chunks or [text]


# ---------- Markdown -> speakable plain text ----------

# Tutor answers are Markdown, but the voice must never read the markup
# aloud: in the live test "### Reasons for Implicit Deny" came out as
# garbled words at exactly the Markdown markers. Every spoken text passes
# through strip_markdown_to_speech() before synthesis (and before the
# cache key, so the key is on the cleaned text). Code blocks are dropped
# entirely — code is shown on screen, never spoken. Inline code, links
# and emphasis collapse to the words a teacher would say.
_FENCE_RE = re.compile(r"^\s*```")
_HEADING_RE = re.compile(r"^\s{0,3}#{1,6}\s+")
_BULLET_RE = re.compile(r"^\s*[-*+]\s+")
_ORDERED_RE = re.compile(r"^\s*\d+[.)]\s+")
_BLOCKQUOTE_RE = re.compile(r"^\s*>\s?")
_HR_RE = re.compile(r"^\s*([-*_])(\s*\1){2,}\s*$")
_HTML_RE = re.compile(r"<[^>]+>")
_IMAGE_RE = re.compile(r"!\[([^\]]*)\]\([^)]*\)")
_LINK_RE = re.compile(r"\[([^\]]*)\]\([^)]*\)")
_BARE_URL_RE = re.compile(r"https?://\S+")
_CODE_SPAN_RE = re.compile(r"`([^`]*)`")
_BOLD_RE = re.compile(r"(\*\*|__)(.+?)\1")
_ITALIC_RE = re.compile(r"(?<!\w)(\*|_)([^*_]+?)\1(?!\w)")


def strip_markdown_to_speech(text: str) -> str:
    """Collapse Markdown to clean, speakable plain text.

    Headings, bullets and numbered items become sentences (a full stop is
    added where the line has no terminal punctuation, so the voice pauses);
    bold/italic markers, links, bare URLs, HTML tags and inline code are
    removed, keeping the words. Returns '' only when nothing speakable
    remains (e.g. the input was a lone code block) — callers fall back to
    the original text in that case.
    """
    lines = []
    in_fence = False
    for raw in text.splitlines():
        line = raw.strip()
        if _FENCE_RE.match(line):
            in_fence = not in_fence
            continue
        if in_fence or not line or _HR_RE.match(line):
            continue
        line = _HEADING_RE.sub("", line)
        line = _BULLET_RE.sub("", line)
        line = _ORDERED_RE.sub("", line)
        line = _BLOCKQUOTE_RE.sub("", line)
        line = _IMAGE_RE.sub(r"\1", line)
        line = _LINK_RE.sub(r"\1", line)
        line = _BARE_URL_RE.sub("", line)
        line = _HTML_RE.sub("", line)
        line = _CODE_SPAN_RE.sub(r"\1", line)
        line = _BOLD_RE.sub(r"\2", line)
        line = _ITALIC_RE.sub(r"\2", line)
        line = re.sub(r"\s+", " ", line).strip()
        if not line:
            continue
        # A line with no terminal punctuation is a heading or list item:
        # end it as a sentence so the voice pauses before the next one.
        if line[-1].isalnum():
            line += "."
        lines.append(line)
    return " ".join(lines)


def _cache_path(key: str) -> Path:
    return CACHE_DIR / f"{key}.mp3"


def _cache_read(key: str) -> Optional[bytes]:
    try:
        p = _cache_path(key)
        if p.exists():
            p.touch()  # LRU: a hit refreshes the mtime
            return p.read_bytes()
    except OSError:
        log.warning("voice cache read failed for %s", key)
    return None


def _cache_write(key: str, audio: bytes) -> None:
    try:
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        _cache_path(key).write_bytes(audio)
        # Evict oldest files until the cache fits the cap.
        files = sorted(CACHE_DIR.glob("*.mp3"), key=lambda p: p.stat().st_mtime)
        total = sum(p.stat().st_size for p in files)
        for p in files:
            if total <= CACHE_MAX_BYTES:
                break
            total -= p.stat().st_size
            p.unlink()
    except OSError:
        log.warning("voice cache write failed for %s", key)


def _log_call(user_id: str, character: str, chars: int, cached: bool, error: bool, model: str = MODEL) -> None:
    """Append one row to voice_calls. Logging must never break the answer:
    any failure is warned and swallowed."""
    try:
        import db
        from db_models import VoiceCall

        with db.SessionLocal() as s:
            s.add(
                VoiceCall(
                    user_id=user_id,
                    character=character,
                    model=model,
                    chars=chars,
                    cost_usd=None,  # unknown — see module docstring
                    cached=cached,
                    error=error,
                )
            )
            s.commit()
    except Exception:
        log.exception("voice call logging failed for user %s", user_id)


# ---------- rate limiting (per user, separate bucket from the tutor) ----------

_hits: dict[str, deque] = defaultdict(deque)


def check_rate(key: str, now: Optional[float] = None) -> None:
    now = now or time.time()
    q = _hits[key]
    while q and q[0] <= now - RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        retry = int(q[0] + RATE_WINDOW - now) + 1
        raise HTTPException(status_code=429, detail="Voice limit reached. Try again later.", headers={"Retry-After": str(retry)})
    q.append(now)


# ---------- ElevenLabs provider ----------

class ElevenLabsProvider:
    """Thin wrapper over the ElevenLabs text-to-speech endpoint. Tests
    replace get_provider() with a fake; production constructs this only
    when a key is configured."""

    def __init__(self, api_key: str):
        self.api_key = api_key

    def synthesize(self, voice_id: str, text: str, settings: Optional[dict] = None) -> bytes:
        import httpx

        resp = httpx.post(
            f"{ELEVENLABS_URL}/{voice_id}",
            headers={"xi-api-key": self.api_key, "Content-Type": "application/json"},
            json={
                "text": text,
                "model_id": MODEL,
                "voice_settings": settings or {"stability": 0.5, "similarity_boost": 0.75},
            },
            timeout=ELEVENLABS_TIMEOUT,
        )
        resp.raise_for_status()
        return resp.content

    def remaining_credits(self) -> Optional[int]:
        """Credits left this billing period, or None when the balance can't
        be read (the key lacks the user_read permission, network error).
        None never blocks anything: the reserve only applies when known."""
        import httpx

        try:
            resp = httpx.get(
                "https://api.elevenlabs.io/v1/user/subscription",
                headers={"xi-api-key": self.api_key},
                timeout=3,
            )
            resp.raise_for_status()
            data = resp.json()
            return max(0, int(data["character_limit"]) - int(data["character_count"]))
        except Exception:
            log.warning("could not read the ElevenLabs credit balance", exc_info=True)
            return None


# Last known balance: {"value": int | None, "at": monotonic seconds}.
_credits: dict = {"value": None, "at": None}
_credits_lock = threading.Lock()
_eleven_down_until = 0.0


def _eleven_circuit_open() -> bool:
    return time.monotonic() < _eleven_down_until


def _trip_eleven_circuit() -> None:
    global _eleven_down_until
    _eleven_down_until = time.monotonic() + ELEVENLABS_CIRCUIT_SECONDS


def _reset_eleven_circuit() -> None:
    global _eleven_down_until
    _eleven_down_until = 0.0


def remaining_credits(provider) -> Optional[int]:
    """The account's remaining credits, re-read at most every CREDITS_TTL
    seconds. Providers without a balance (test fakes) return None."""
    reader = getattr(provider, "remaining_credits", None)
    if reader is None:
        return None
    now = time.monotonic()
    with _credits_lock:
        fresh = _credits["at"] is not None and now - _credits["at"] < CREDITS_TTL
        if fresh:
            return _credits["value"]
    value = reader()
    with _credits_lock:
        _credits["value"], _credits["at"] = value, now
    return value


def _spend_credits(chars: int) -> None:
    """Subtract a synthesis from the cached balance until the next re-read."""
    with _credits_lock:
        if _credits["value"] is not None:
            _credits["value"] = max(0, _credits["value"] - chars)


# Daily Realtime spend guard state: {"day": date, "chars": int}.
_realtime_spend: dict = {"day": None, "chars": 0}
_realtime_spend_lock = threading.Lock()
_realtime_down_until = 0.0


def _realtime_circuit_open() -> bool:
    return time.monotonic() < _realtime_down_until


def _trip_realtime_circuit() -> None:
    global _realtime_down_until
    _realtime_down_until = time.monotonic() + OPENAI_REALTIME_CIRCUIT_SECONDS


def _reset_realtime_circuit() -> None:
    global _realtime_down_until
    _realtime_down_until = 0.0


def _reserve_realtime_chars(chars: int) -> None:
    """Charge the daily Realtime character budget or raise. Charged
    before synthesis and never refunded: a failed session may still
    have billed audio tokens, so the guard stays conservative."""
    if OPENAI_REALTIME_DAILY_CHAR_BUDGET <= 0:
        return
    today = date.today()
    with _realtime_spend_lock:
        if _realtime_spend["day"] != today:
            _realtime_spend["day"], _realtime_spend["chars"] = today, 0
        if _realtime_spend["chars"] + chars > OPENAI_REALTIME_DAILY_CHAR_BUDGET:
            raise RuntimeError("Realtime daily character budget exhausted")
        _realtime_spend["chars"] += chars


def _pcm16_to_wav(pcm: bytes, rate: int = 24000) -> bytes:
    """Wrap raw 24 kHz PCM16 (the Realtime audio format) in a WAV
    container the browser's native player can play as a segment."""
    if len(pcm) % 2:
        pcm = pcm[:-1]
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(rate)
        wav.writeframes(pcm)
    return buf.getvalue()


def _normalize_for_transcript_check(text: str) -> str:
    folded = unicodedata.normalize("NFKD", text.lower())
    folded = "".join(c for c in folded if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", " ", folded).strip()


def _transcript_matches(expected: str, transcript: str) -> bool:
    """A Realtime model follows an instruction; it does not read a file,
    so word-for-word is not guaranteed. Accept close readings (numbers,
    commands and accents legitimately differ in the transcript) and
    reject a response that plainly said something else — serving wrong
    speech is worse than the text-only fallback."""
    if not transcript.strip():
        return True  # no transcript events: nothing to check against
    a, b = _normalize_for_transcript_check(expected), _normalize_for_transcript_check(transcript)
    if not a or not b:
        return True
    return difflib.SequenceMatcher(None, a, b).ratio() >= 0.55


def _realtime_connect(url: str, api_key: str, timeout: float):
    """Open the Realtime WebSocket. Isolated so tests fake the socket
    instead of the network. The key stays backend-only."""
    from websockets.sync.client import connect

    return connect(
        url,
        additional_headers={"Authorization": f"Bearer {api_key}"},
        open_timeout=timeout,
        close_timeout=5,
    )


class OpenAIProvider:
    """Fallback voice via the OpenAI Realtime API (same key as the tutor).

    One short-lived session per chunk: session.update locks output to
    audio (24 kHz PCM16, character voice), then a context-free
    response.create (empty input) instructs the model to say the chunk
    exactly, in the requested language's native accent. Audio deltas
    are collected until response.done and returned as WAV bytes.
    Any failure raises; callers degrade to the text-only fallback.
    """
    def __init__(self, api_key: str):
        self.api_key = api_key

    def synthesize(self, voice_id: str, text: str, settings: Optional[dict] = None, lang: str = "en", character: str = "cypher") -> bytes:
        if _realtime_circuit_open():
            raise RuntimeError("Realtime circuit open after a recent failure")
        _reserve_realtime_chars(len(text))
        voice = OPENAI_REALTIME_VOICE.get(character, "ash")
        persona = CHARACTER_LANG_INSTRUCTIONS.get(character, CHARACTER_LANG_INSTRUCTIONS["cypher"])
        instructions = (
            f"{persona.get(lang, persona['en'])} "
            "Say exactly the following text, word for word, without adding, "
            f"omitting or translating anything:\n{text}"
        )
        deadline = time.monotonic() + OPENAI_REALTIME_TIMEOUT
        pcm = bytearray()
        transcript: list[str] = []
        try:
            url = f"wss://api.openai.com/v1/realtime?model={OPENAI_REALTIME_MODEL}"
            with _realtime_connect(url, self.api_key, OPENAI_REALTIME_TIMEOUT) as ws:
                ws.send(json.dumps({
                    "type": "session.update",
                    "session": {
                        "type": "realtime",
                        "output_modalities": ["audio"],
                        "audio": {"output": {
                            "format": {"type": "audio/pcm", "rate": 24000},
                            "voice": voice,
                        }},
                    },
                }))
                ws.send(json.dumps({
                    "type": "response.create",
                    "response": {
                        "input": [],
                        "output_modalities": ["audio"],
                        "instructions": instructions,
                        # Cost cap: ~2 output tokens per character is
                        # roughly double a normal reading of the chunk,
                        # so a runaway response stops instead of billing.
                        "max_output_tokens": max(256, len(text) * 2),
                    },
                }))
                while True:
                    remaining = deadline - time.monotonic()
                    if remaining <= 0:
                        raise TimeoutError("Realtime synthesis timed out")
                    event = json.loads(ws.recv(timeout=remaining))
                    etype = event.get("type", "")
                    if etype in ("response.output_audio.delta", "response.audio.delta"):
                        import base64
                        pcm += base64.b64decode(event.get("delta", ""))
                    elif etype in ("response.output_audio_transcript.delta", "response.audio_transcript.delta"):
                        transcript.append(event.get("delta", ""))
                    elif etype == "error":
                        err = event.get("error") or {}
                        raise RuntimeError(f"Realtime API error: {err.get('message', 'unknown')}")
                    elif etype == "response.done":
                        status = (event.get("response") or {}).get("status")
                        if status not in (None, "completed"):
                            raise RuntimeError(f"Realtime response status: {status}")
                        break
        except Exception:
            _trip_realtime_circuit()
            raise
        if not pcm:
            _trip_realtime_circuit()
            raise RuntimeError("Realtime returned no audio")
        if not _transcript_matches(text, "".join(transcript)):
            log.warning("Realtime transcript mismatch for %s; discarding audio", character)
            raise RuntimeError("Realtime transcript did not match the requested text")
        _reset_realtime_circuit()
        return _pcm16_to_wav(bytes(pcm))


def _fallback_cache_provider(character: str) -> str:
    """Cache namespace for Realtime audio: model + voice, so changing
    either re-synthesizes instead of replaying the old voice."""
    return f"openai-realtime:{OPENAI_REALTIME_MODEL}:{OPENAI_REALTIME_VOICE.get(character, 'ash')}"


def get_fallback_provider() -> Optional[OpenAIProvider]:
    key = os.getenv("OPENAI_API_KEY")
    return OpenAIProvider(key) if key else None

def get_provider() -> Optional[ElevenLabsProvider]:
    """Returns a provider, or None when no key is configured. Tests replace this."""
    key = os.getenv("ELEVENLABS_API_KEY")
    if not key:
        return None
    return ElevenLabsProvider(key)


# ---------- routes ----------

class SpeakReq(BaseModel):
    character: str = Field(max_length=32)
    text: str = Field(min_length=1, max_length=MAX_TEXT_CHARS)
    #: "briefing" for mission briefing turns (protected by the credit
    #: reserve), "lesson" for everything else (the default).
    purpose: str = Field(default="lesson", max_length=16)
    lang: str = Field(default="en", max_length=8)


@router.get("/voice/status")
def voice_status(request: Request):
    """Which characters have a voice configured. Booleans only — no key
    material and no voice IDs ever leave the backend. `text_only`: the
    student's school keeps voices off, so the UI shows the tutor's text."""
    user_id = resolve_user_id(request)
    if user_id is not None and voice_blocked_by_school(user_id):
        return {"configured": False, "model": MODEL, "characters": {c: False for c in CHARACTER_VOICE_ENV}, "text_only": True}
    return {
        "configured": bool(os.getenv("ELEVENLABS_API_KEY") or os.getenv("OPENAI_API_KEY")),
        "model": MODEL,
        "characters": {c: bool(voice_id_for(c) or os.getenv("OPENAI_API_KEY")) for c in CHARACTER_VOICE_ENV},
    }


def _synthesize_missing(provider, voice_id: str, character: str, chunks: list[str], cached_audios: list, lang: str = "en", provider_name: str = "elevenlabs") -> list[bytes]:
    """Synthesize the chunks the cache did not have, in parallel.

    Returns the audio bytes per chunk, in order. A failure in any chunk
    raises, so the caller degrades to the text-only fallback instead of
    serving partial audio. Chunks that were already cached are never
    re-synthesized, and a chunk synthesized here is cached before
    returning, so a retry after a partial failure is cheap.
    """
    audios: list = list(cached_audios)

    def _one(index: int) -> None:
        chunk = chunks[index]
        audio = provider.synthesize(voice_id, chunk, voice_settings_for(character), lang=lang, character=character) if provider_name.startswith("openai") else provider.synthesize(voice_id, chunk, voice_settings_for(character))
        _cache_write(cache_key(character, chunk, voice_id, lang, provider_name), audio)
        audios[index] = audio

    missing = [i for i, a in enumerate(audios) if a is None]
    if missing:
        pool = ThreadPoolExecutor(max_workers=min(MAX_CHUNK_WORKERS, len(missing)))
        futures = [pool.submit(_one, i) for i in missing]
        deadline = time.monotonic() + SYNTH_DEADLINE_SECONDS
        try:
            first_error = None
            for f in futures:
                # One shared deadline for the whole attempt, not per
                # chunk: a stalled provider raises here and the caller
                # falls back, instead of the panel hanging forever.
                # A failed chunk does not abandon its siblings: they
                # finish and cache, so a retry only re-synthesizes the
                # chunk that actually failed.
                try:
                    f.result(timeout=max(0.1, deadline - time.monotonic()))
                except FuturesTimeoutError:
                    raise
                except Exception as exc:  # noqa: BLE001 - re-raised below
                    if first_error is None:
                        first_error = exc
            if first_error is not None:
                raise first_error
        except FuturesTimeoutError as exc:
            raise TimeoutError(
                f"{provider_name} synthesis exceeded {SYNTH_DEADLINE_SECONDS}s deadline"
            ) from exc
        finally:
            # Do not wait for stalled provider threads; any chunk that
            # does finish still lands in the disk cache for the retry.
            pool.shutdown(wait=False, cancel_futures=True)
    return [a for a in audios if a is not None]


def _synthesize_fallback_with_retry(provider, voice_id: str, character: str, chunks: list[str], cached_audios: list, lang: str) -> list[bytes]:
    """Realtime fallback synthesis with one retry of the missing chunks.

    One transient chunk failure (a Realtime error event, a transcript
    mismatch, a stalled session) used to kill the whole response: the
    SOC briefing went silent even though the sibling chunk had already
    synthesized and cached (2026-12-19, after PR #331 orphaned the
    mixed-provider cache and every SOC line had to synthesize fresh).
    The retry re-reads this provider's cache namespace, so it only
    re-synthesizes the chunk that failed, in the same pinned voice.
    The circuit breaker a failed chunk tripped is reset for the retry;
    if the retry also fails it re-trips and the caller degrades to
    text-only as before."""
    provider_name = _fallback_cache_provider(character)
    try:
        return _synthesize_missing(provider, voice_id, character, chunks, cached_audios, lang, provider_name)
    except Exception:
        log.warning("Realtime fallback chunk failed; retrying missing chunks once", exc_info=True)
        _reset_realtime_circuit()
        fresh_cached = _cached_audios_for(provider_name, character, chunks, voice_id, lang)
        return _synthesize_missing(provider, voice_id, character, chunks, fresh_cached, lang, provider_name)


def _audio_envelope(character: str, speakable: str, audios: list[bytes], cached: bool) -> dict:
    """The success envelope for synthesized audio: the chunks in order for
    the frontend to play sequentially, plus the concatenated bytes for any
    consumer that plays a single file."""
    import base64

    return {
        "character": character,
        "text": speakable,
        "audio_b64": base64.b64encode(b"".join(audios)).decode(),
        "audio_segments": [base64.b64encode(a).decode() for a in audios],
        # Realtime segments are WAV, ElevenLabs/legacy segments MP3;
        # the browser sniffs each segment, this is the honest label.
        "mime": "audio/wav" if audios and audios[0][:4] == b"RIFF" else "audio/mpeg",
        "cached": cached,
        "fallback": False,
    }


def _fallback_envelope(character: str, speakable: str, reason: str) -> dict:
    return {
        "character": character,
        "text": speakable,
        "audio_b64": None,
        "audio_segments": [],
        "mime": None,
        "cached": False,
        "fallback": True,
        "reason": reason,
    }


def _cached_audios_for(provider_name: str, character: str, chunks: list[str], voice_id: Optional[str], lang: str) -> list:
    """Cached chunk audio from ONE provider namespace only.

    One response = one voice (2026-12-19 live: Cypher's French mission
    briefing switched female/male mid-line). The cache read used to take
    each chunk from whichever provider had it — ElevenLabs' designed
    male Cypher for cached chunks, the OpenAI fallback voice for the
    rest — so a partially-cached briefing literally changed voice
    between chunks. Now a response is served entirely from one
    provider's namespace: a full hit in either namespace serves as-is;
    otherwise the synthesizing provider fills only its own namespace's
    gaps and the other provider's chunks are ignored (re-synthesized),
    never mixed in. The legacy pre-Realtime "openai" namespace is no
    longer read at all, so its audio can never resurface."""
    return [_cache_read(cache_key(character, c, voice_id, lang, provider_name)) for c in chunks]


@router.post("/voice/speak")
def speak(body: SpeakReq, user_id: str = Depends(require_user_id)):
    character = body.character.lower()
    if character not in CHARACTER_VOICE_ENV:
        raise HTTPException(status_code=400, detail=f"Unknown character: {body.character}")
    purpose = body.purpose.lower()
    lang = body.lang.lower().split("-")[0]
    if lang not in LANGS:
        raise HTTPException(status_code=400, detail=f"Unknown lang: {body.lang}")
    if purpose not in PURPOSES:
        raise HTTPException(status_code=400, detail=f"Unknown purpose: {body.purpose}")
    # Paywall: voice generation spends real money, so it is a subscriber (or
    # owner) benefit, not a free signed-in benefit — same gate as the tutor.
    if not is_subscribed(user_id):
        raise HTTPException(status_code=402, detail="Character voices require an active subscription.")
    if voice_blocked_by_school(user_id):
        raise HTTPException(status_code=403, detail="Your school has not turned on the voices for this class.")

    text = body.text.strip()
    # The single chokepoint: every spoken text is stripped to clean,
    # speakable plain text before synthesis, caching and logging — the
    # voice never reads Markdown markers aloud. The cache key is on the
    # cleaned text, so differently-marked repeats of the same words hit.
    # An input that strips to nothing (a lone code block) falls back to
    # the original text rather than synthesising silence.
    speakable = strip_markdown_to_speech(text) or text
    # A long answer is spoken chunk by chunk (see split_into_chunks): one
    # ElevenLabs request per chunk, each inside the provider's character
    # limit and the 30 s call timeout. The cache is per chunk, so a repeat
    # — or a new answer sharing sentences with a spoken one — reuses audio.
    chunks = split_into_chunks(speakable)
    # The voice ID is part of the cache key, so it is resolved before the
    # cache read: after an env-file voice swap the old voice's cached
    # audio simply never matches, and the new voice synthesizes fresh.
    voice_id = voice_id_for(character)
    # Per-provider cache views — never merged (see _cached_audios_for).
    eleven_cached = _cached_audios_for("elevenlabs", character, chunks, voice_id, lang)
    realtime_cached = _cached_audios_for(_fallback_cache_provider(character), character, chunks, voice_id, lang)
    cached_audios = eleven_cached if all(a is not None for a in eleven_cached) else realtime_cached
    if all(a is not None for a in cached_audios):
        # Full hit: serve without a provider or a key, exactly as the old
        # whole-text cache did — a lesson already spoken once still speaks
        # after the key is rotated or removed.
        _log_call(user_id, character, len(speakable), cached=True, error=False)
        return _audio_envelope(character, speakable, cached_audios, cached=True)

    # Spend control: the per-user limit guards ElevenLabs spend, so it only
    # counts requests that will synthesize something — a full cache hit
    # (above) costs nothing and never touches the learner's budget.
    check_rate(f"user:{user_id}")

    provider = None if _eleven_circuit_open() else get_provider()
    if provider is None or voice_id is None:
        fb = get_fallback_provider()
        if fb is not None:
            try:
                audios = _synthesize_fallback_with_retry(fb, voice_id, character, chunks, realtime_cached, lang)
                _log_call(user_id, character, len(speakable), cached=False, error=False, model=OPENAI_REALTIME_MODEL)
                return _audio_envelope(character, speakable, audios, cached=False)
            except Exception:
                log.warning("OpenAI Realtime fallback failed; text-only", exc_info=True)
        # No key or no voice ID yet (Spencer supplies both himself, portal
        # -> server env file). Text-only fallback: the frontend shows the
        # subtitles and Cypher still animates; nothing here is an error.
        _log_call(user_id, character, len(speakable), cached=False, error=False)
        return _fallback_envelope(character, speakable, "voice_not_configured")

    # Credit reserve: lesson read-aloud may not spend the credits kept back
    # for mission briefings. Only the chunks still to synthesize cost
    # anything; an unknown balance (None) never blocks.
    if purpose == "lesson" and LESSON_RESERVE_CREDITS > 0:
        cost = sum(len(c) for c, a in zip(chunks, eleven_cached) if a is None)
        left = remaining_credits(provider)
        if left is not None and left - cost < LESSON_RESERVE_CREDITS:
            log.info("lesson voice held back: %s credits left, reserve %s", left, LESSON_RESERVE_CREDITS)
            fb = get_fallback_provider()
            if fb is not None:
                try:
                    audios = _synthesize_fallback_with_retry(fb, voice_id, character, chunks, realtime_cached, lang)
                    _log_call(user_id, character, len(speakable), cached=False, error=False, model=OPENAI_REALTIME_MODEL)
                    return _audio_envelope(character, speakable, audios, cached=False)
                except Exception:
                    log.warning("OpenAI Realtime fallback failed; text-only", exc_info=True)
            _log_call(user_id, character, len(speakable), cached=False, error=False)
            return _fallback_envelope(character, speakable, "voice_budget_reserved")

    try:
        # lang must reach the cache write too: without it French/Spanish
        # ElevenLabs chunks were cached under the English key and never
        # hit on the next French request.
        audios = _synthesize_missing(provider, voice_id, character, chunks, eleven_cached, lang)
        _reset_eleven_circuit()
    except Exception:
        _trip_eleven_circuit()
        # Upstream failure degrades to the same text-only fallback — a
        # voice outage must never 500 the lesson or the mission.
        log.warning("ElevenLabs synthesis failed for character %s", character, exc_info=True)
        fb = get_fallback_provider()
        if fb is not None:
            try:
                audios = _synthesize_fallback_with_retry(fb, voice_id, character, chunks, realtime_cached, lang)
                _log_call(user_id, character, len(speakable), cached=False, error=False, model=OPENAI_REALTIME_MODEL)
                return _audio_envelope(character, speakable, audios, cached=False)
            except Exception:
                log.warning("OpenAI Realtime fallback failed; text-only", exc_info=True)
        _log_call(user_id, character, len(speakable), cached=False, error=True)
        return _fallback_envelope(character, speakable, "voice_unavailable")

    _spend_credits(sum(len(c) for c, a in zip(chunks, eleven_cached) if a is None))
    _log_call(user_id, character, len(speakable), cached=False, error=False)
    return _audio_envelope(character, speakable, audios, cached=False)
