"""Entitled content API: serves premium curriculum content only to subscribers.

The paywall is enforced HERE, server-side — the public JS bundle contains no
premium lesson bodies, card answers, or exam questions (see
scripts/export-content.mjs; the bundle carries only the free tier + structure).

Data source: backend/data/content.json, generated from the JS curriculum files
by `node scripts/export-content.mjs`. It is loaded once at import and cached in
memory (it is static per deploy; a redeploy picks up a regenerated file).

Endpoints (mounted on both /content/* and /api/content/*, like the other routers):
  GET /content/catalog            public structure (no bodies) — anyone
  GET /content/deck/{deck_id}     cards + puzzles for one deck;
                                  ?lang=fr|es overlays translated cards
                                  per-card (shared UUIDs) and reports
                                  `lang` + `translatedCards`/`cardCount`
                                  + `translatedPuzzles`/`puzzleCount`
  GET /content/lesson/{lesson_id} reading body (+ cypher note) for one lesson;
                                  ?lang=fr|es serves the translated body
                                  when one exists, else English — the
                                  response `lang` names what was served
  GET /content/note/{key}         one module study note
  GET /content/lesson/{id}/video  verbatim lesson-video URL (+ music-free
                                  twin + poster); free lessons open,
                                  premium 401/402. URLs live server-side
                                  (backend/data/lesson_videos.json) so the
                                  public bundle cannot enumerate them
  GET /content/library-module/{id}
                                  legacy-library concept details + quiz
                                  answers (backend/data/library_modules.json);
                                  premium 401/402, titles/summaries stay
                                  bundled/public
  GET /content/cissp-diagnostic   free-account diagnostic (answers withheld);
                                  POST .../score returns breakdown, review gated;
                                  ?lang=fr|es serves the translated overlay
                                  (cisspPhase2.diagnosticI18n), else English
  GET /content/exam/{cert_id}     a freshly built timed exam (server-side pool);
                                  ?lang=fr|es is all-or-nothing per cert
                                  pool (see build_exam), else English.
                                  The CISSP exam is 100% CISSP material:
                                  CISSP-track cards + reviewed judgment
                                  questions only, never other tracks'
                                  cards (audit B-013, 2026-12-21).
                                  The CISSP judgment questions ride the
                                  same flip: translated fr/es overlays
                                  (cisspPhase2.judgmentI18n) are served
                                  inside a fr/es exam, English otherwise
  GET /content/exam/{cert_id}/lang
                                  which language that cert's pool
                                  currently serves in ?lang=fr|es,
                                  without building an exam — the start
                                  screen's English notice keys off it

Gating (same semantics as the AI tutor, backend/ai_tutor.py):
  - free deck / free lesson: 200 for anyone, no sign-in needed.
  - premium deck / lesson / note / exam: anonymous -> 401, signed-in
    non-subscriber -> 402, subscriber or owner (BILLING_OWNER_EMAILS) -> 200.
  - unknown deck / lesson / note / cert -> 404.

Rate limiting: in-memory per-user (or per-IP when anonymous) deque, same shape
as the tutor's check_rate. Content reads are cheap, so the limit is generous
(300/min by default); it exists to blunt bulk scraping of the exam endpoint,
not to ration study. Env overrides: CONTENT_RATE_LIMIT / CONTENT_RATE_WINDOW.
"""
from __future__ import annotations

import hashlib
import hmac
import json
import logging
import math
import os
import random
import time
from collections import deque
from datetime import datetime, timezone
from urllib.parse import quote, urlparse
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse

from auth.deps import resolve_user_id
from billing import is_subscribed

log = logging.getLogger("content")

router = APIRouter(prefix="/content", tags=["content"])

_DATA_PATH = Path(__file__).with_name("data") / "content.json"

RATE_LIMIT = int(os.getenv("CONTENT_RATE_LIMIT", "300"))  # requests per window per key
RATE_WINDOW = int(os.getenv("CONTENT_RATE_WINDOW", "60"))  # seconds
_hits: dict[str, deque] = {}


def _check_rate(key: str, now: Optional[float] = None) -> None:
    now = now or time.time()
    q = _hits.setdefault(key, deque())
    while q and q[0] <= now - RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        retry = int(q[0] + RATE_WINDOW - now) + 1
        raise HTTPException(
            status_code=429,
            detail="Content limit reached. Try again later.",
            headers={"Retry-After": str(retry)},
        )
    q.append(now)


_data: dict | None = None


def load_data() -> dict:
    """Load (and cache) the content dataset. Raises RuntimeError when missing."""
    global _data
    if _data is None:
        if not _DATA_PATH.exists():
            raise RuntimeError(
                "content.json is missing — run `node scripts/export-content.mjs` "
                "to generate backend/data/content.json from the curriculum sources."
            )
        with open(_DATA_PATH, encoding="utf-8") as fh:
            _data = json.load(fh)
    return _data


def _deck_index(data: dict) -> dict[str, dict]:
    return {d["id"]: d for t in data["tracks"] for tier in t["tiers"] for d in tier["decks"]}


def _all_cards(data: dict) -> list[dict]:
    return [c for t in data["tracks"] for tier in t["tiers"] for d in tier["decks"] for c in d["cards"]]


#: Content languages beyond English (phase 2 i18n: lessons, then the
#: flashcards/exams mechanism). A request for any other value, or for
#: content not yet translated, serves English and says so in `lang` —
#: never a silent mix, never an error for a study read.
CONTENT_LANGS = ("fr", "es")
#: Back-compat alias (the lesson mechanism named it first).
LESSON_LANGS = CONTENT_LANGS


def _overlay_card(card: dict, overlay: dict | None) -> dict:
    """One card with its translated q/a/x/wrong overlaid on the SAME id.

    The shared-UUID rule: progress is keyed by card id, so a translation
    never mints a new card — only the learner-facing strings change, and
    `rev` is untouched. Returns the original dict when untranslated.
    """
    if not overlay:
        return card
    return {
        **card,
        "q": overlay.get("q", card["q"]),
        "a": overlay.get("a", card["a"]),
        "x": overlay.get("x", card.get("x")),
        "wrong": list(overlay.get("wrong") or card.get("wrong") or []),
    }


def _overlay_puzzle(puzzle: dict, overlay: dict | None) -> dict:
    """One puzzle with translated prompt/x/items overlaid on the same id.

    answer/tolerance/unit/goal/widget are language-neutral and never
    duplicated in the overlay, so they ride through unchanged.
    """
    if not overlay:
        return puzzle
    out = {**puzzle}
    for field in ("prompt", "x", "items"):
        if overlay.get(field) is not None:
            out[field] = list(overlay[field]) if field == "items" else overlay[field]
    return out


def _data_with_card_overlay(data: dict, lang: str) -> dict:
    """A shallow copy of the dataset with every translated card overlaid.

    Used by the exam builder, which must overlay the WHOLE pool before
    sampling: build_questions draws fallback distractors from other cards'
    answers, so a half-overlaid pool would mix languages inside one
    question's options. The cached dataset is never mutated.
    """
    overlays = (data.get("cardsI18n") or {}).get(lang) or {}
    if not overlays:
        return data
    tracks = []
    for track in data["tracks"]:
        tiers = []
        for tier in track["tiers"]:
            decks = [
                {**deck, "cards": [_overlay_card(c, overlays.get(c["id"])) for c in deck["cards"]]}
                for deck in tier["decks"]
            ]
            tiers.append({**tier, "decks": decks})
        tracks.append({**track, "tiers": tiers})
    return {**data, "tracks": tracks}


def _public_tracks(data: dict) -> list[dict]:
    """Structure without premium bodies: premium decks keep stubs only.

    Mirrors buildPublicData (scripts/export-content-lib.mjs) so the two
    public-track builders never disagree: card stubs carry id, rev and
    legacyId; puzzle stubs carry exactly {id, legacyId, deckId}.
    """
    free = set(data["freeDecks"])
    out = []
    for track in data["tracks"]:
        tiers = []
        for tier in track["tiers"]:
            decks = []
            for deck in tier["decks"]:
                if deck["id"] in free:
                    decks.append(deck)
                else:
                    decks.append(
                        {
                            **deck,
                            "puzzles": [
                                {
                                    "id": p["id"],
                                    **({"legacyId": p["legacyId"]} if "legacyId" in p else {}),
                                    "deckId": deck["id"],
                                }
                                for p in deck.get("puzzles", [])
                            ],
                            "cards": [
                                {
                                    "id": c["id"],
                                    "deckId": c["deckId"],
                                    "trackId": c["trackId"],
                                    "rev": c["rev"],
                                    **({"legacyId": c["legacyId"]} if "legacyId" in c else {}),
                                }
                                for c in deck["cards"]
                            ],
                        }
                    )
            tiers.append({**tier, "decks": decks})
        out.append({**track, "tiers": tiers})
    return out


def _rate_key(request: Request, user_id: str | None) -> str:
    if user_id:
        return f"user:{user_id}"
    host = request.client.host if request.client else "unknown"
    return f"ip:{host}"


def _require_entitled(request: Request, free: bool) -> str | None:
    """Resolve the caller; raise 401 (anonymous) or 402 (signed-in, not
    subscribed) for premium content. Returns the user id or None."""
    user_id = resolve_user_id(request)
    if free:
        return user_id
    if user_id is None:
        raise HTTPException(status_code=401, detail="Sign in to access this content.")
    if not is_subscribed(user_id):
        raise HTTPException(status_code=402, detail="This content requires an active subscription.")
    return user_id


def _require_signed_in(request: Request) -> str:
    """Any signed-in account (free or subscribed); anonymous -> 401."""
    user_id = resolve_user_id(request)
    if user_id is None:
        raise HTTPException(status_code=401, detail="Sign in to access this content.")
    return user_id


def _json(content, status_code: int = 200, cache: str | None = None) -> JSONResponse:
    headers = {"Cache-Control": cache} if cache else {}
    return JSONResponse(content=content, status_code=status_code, headers=headers)


# ---------- read endpoints ----------


@router.get("/catalog")
def content_catalog(request: Request):
    data = load_data()
    _check_rate(_rate_key(request, resolve_user_id(request)))
    decks = _deck_index(data)
    return _json(
        {
            "tracks": _public_tracks(data),
            "domains": data["domains"],
            "freeDecks": data["freeDecks"],
            "freeLessons": data["freeLessons"],
            "counts": {
                "decks": len(decks),
                "cards": len(_all_cards(data)),
                "lessons": len(data["lessons"]),
                "notes": len(data["notes"]),
            },
        },
        cache="public, max-age=3600",
    )


@router.get("/deck/{deck_id}")
def content_deck(deck_id: str, request: Request, lang: str = "en"):
    data = load_data()
    deck = _deck_index(data).get(deck_id)
    if deck is None:
        raise HTTPException(status_code=404, detail="Unknown deck.")
    # Entitlement is language-blind: a premium deck is premium in fr/es too.
    user_id = _require_entitled(request, deck_id in data["freeDecks"])
    _check_rate(_rate_key(request, user_id))
    # Per-card overlay: a partially translated deck serves its translated
    # cards (same UUIDs, progress untouched) and reports the count, so the
    # mix is visible and honest rather than silent. `lang` names the
    # requested language only when the deck is complete in it; otherwise
    # it reports "en" and the UI shows the not-translated-yet note.
    card_overlays = (data.get("cardsI18n") or {}).get(lang) or {} if lang in CONTENT_LANGS else {}
    puzzle_overlays = (data.get("puzzlesI18n") or {}).get(lang) or {} if lang in CONTENT_LANGS else {}
    title_overlay = ((data.get("deckI18n") or {}).get(lang) or {}).get(deck_id) or {} \
        if lang in CONTENT_LANGS else {}
    cards = [_overlay_card(c, card_overlays.get(c["id"])) for c in deck["cards"]]
    translated_cards = sum(1 for c in deck["cards"] if c["id"] in card_overlays)
    # Puzzles overlay per-puzzle like cards; report their counts too, so
    # the practice warning covers puzzles, not just cards.
    translated_puzzles = sum(
        1 for pz in deck.get("puzzles", []) if pz["id"] in puzzle_overlays)
    served_lang = lang if translated_cards and translated_cards == len(deck["cards"]) else "en"
    return _json(
        {
            "deck": {
                "id": deck["id"],
                "title": title_overlay.get("title", deck["title"]),
                "summary": title_overlay.get("summary", deck.get("summary")),
                "trackId": deck["trackId"],
                "tierId": deck["tierId"],
                "cissp": deck.get("cissp"),
                "secplus": deck.get("secplus"),
                "saa": deck.get("saa"),
                "cysa": deck.get("cysa"),
                "awss": deck.get("awss"),
                "resources": deck.get("resources", []),
                "cardCount": len(deck["cards"]),
            },
            "cards": cards,
            "puzzles": [
                _overlay_puzzle(p, puzzle_overlays.get(p["id"])) for p in deck.get("puzzles", [])
            ],
            "lang": served_lang,
            "translatedCards": translated_cards,
            "cardCount": len(deck["cards"]),
            "translatedPuzzles": translated_puzzles,
            "puzzleCount": len(deck.get("puzzles", [])),
        },
        cache="no-store",
    )


@router.get("/lesson/{lesson_id}")
def content_lesson(lesson_id: str, request: Request, lang: str = "en"):
    data = load_data()
    content = data["lessons"].get(lesson_id)
    if content is None:
        raise HTTPException(status_code=404, detail="Unknown lesson.")
    user_id = _require_entitled(request, lesson_id in data["freeLessons"])
    _check_rate(_rate_key(request, user_id))
    served_lang = "en"
    if lang in CONTENT_LANGS:
        translated = (data.get("lessonsI18n") or {}).get(lang, {}).get(lesson_id)
        if translated is not None:
            content = translated
            served_lang = lang
    return _json(
        {
            "lessonId": lesson_id,
            "lang": served_lang,
            "content": content,
            # Cypher notes are not translated yet (queue in
            # docs/LOCALIZATION.md); the English note rides along.
            "cipherNote": data["cipherNotes"].get(lesson_id),
        },
        cache="no-store",
    )


@router.get("/note/{key:path}")
def content_note(key: str, request: Request):
    data = load_data()
    note = data["notes"].get(key)
    if note is None:
        # Notes can also be keyed by term ("term:<Term>"); the frontend falls
        # back to the concept's short detail when there is no full note.
        raise HTTPException(status_code=404, detail="No full note for this concept.")
    user_id = _require_entitled(request, False)  # notes are premium content
    _check_rate(_rate_key(request, user_id))
    return _json({"key": key, "body": note["body"], "example": note.get("example"), "tip": note.get("tip")},
                 cache="no-store")



# ---------- lesson videos + legacy library (server-side URL/answer maps) ----------

_VIDEOS_PATH = Path(__file__).with_name("data") / "lesson_videos.json"
_LIBRARY_PATH = Path(__file__).with_name("data") / "library_modules.json"
_videos: dict | None = None
_library: dict | None = None


def _load_json_map(path: Path, what: str) -> dict:
    if not path.exists():
        raise RuntimeError(
            f"{path.name} is missing — it ships with the backend "
            f"(extracted {what}); redeploy the backend tree."
        )
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def load_videos() -> dict:
    """{lesson_id: {lang: {url, poster}}} — extracted from the old bundled
    LessonView map. Loaded once, cached (static per deploy)."""
    global _videos
    if _videos is None:
        _videos = _load_json_map(_VIDEOS_PATH, "lesson-video URLs")
    return _videos


def load_library() -> dict:
    """{module_id: {concepts: {id: detail}, quiz: [{correct, explanation}],
    sessions: {id: answer}}} — the legacy-library bodies/answers that used
    to ship in src/data/modules.js."""
    global _library
    if _library is None:
        _library = _load_json_map(_LIBRARY_PATH, "legacy-library details/answers")
    return _library


def _nomusic_url(url: str) -> str:
    """Music-free twin: `-nomusic` inserted before the extension (same
    derivation the player used when URLs were bundled)."""
    for ext in (".mp4", ".webm", ".mov"):
        if url.lower().endswith(ext):
            return url[: -len(ext)] + "-nomusic" + url[-len(ext):]
    return url


def _maybe_sign_r2(url: str) -> str:
    """Presign the stored object URL when R2 S3 credentials are configured.

    Env-ready for the private-bucket follow-up: with R2_ACCOUNT_ID,
    R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY and R2_BUCKET set (and the
    bucket made private), entitled responses carry short-lived SigV4
    presigned URLs (R2_SIGNED_URL_TTL seconds, default 3600) instead of
    the public r2.dev URL. Without the full set the stored URL is returned
    unchanged — the bucket is still public, but its URLs are no longer
    enumerable from the JS bundle. No credentials are invented here; they
    come only from the host environment."""
    account = os.getenv("R2_ACCOUNT_ID")
    access_key = os.getenv("R2_ACCESS_KEY_ID")
    secret = os.getenv("R2_SECRET_ACCESS_KEY")
    bucket = os.getenv("R2_BUCKET")
    if not (account and access_key and secret and bucket):
        return url
    key = urlparse(url).path.lstrip("/")
    if not key:
        return url
    host = os.getenv("R2_ENDPOINT_HOST") or f"{bucket}.{account}.r2.cloudflarestorage.com"
    now = datetime.now(timezone.utc)
    amz_date = now.strftime("%Y%m%dT%H%M%SZ")
    date_stamp = now.strftime("%Y%m%d")
    region, service = "auto", "s3"
    scope = f"{date_stamp}/{region}/{service}/aws4_request"
    ttl = os.getenv("R2_SIGNED_URL_TTL", "3600")
    params = {
        "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
        "X-Amz-Credential": f"{access_key}/{scope}",
        "X-Amz-Date": amz_date,
        "X-Amz-Expires": ttl,
        "X-Amz-SignedHeaders": "host",
    }
    canonical_uri = "/" + quote(key, safe="/~")
    canonical_qs = "&".join(
        f"{quote(k, safe='~')}={quote(v, safe='~')}" for k, v in sorted(params.items())
    )
    canonical_request = "\n".join([
        "GET", canonical_uri, canonical_qs, f"host:{host}\n", "host", "UNSIGNED-PAYLOAD",
    ])
    string_to_sign = "\n".join([
        "AWS4-HMAC-SHA256", amz_date, scope,
        hashlib.sha256(canonical_request.encode()).hexdigest(),
    ])

    def _sign(key_bytes: bytes, msg: str) -> bytes:
        return hmac.new(key_bytes, msg.encode(), hashlib.sha256).digest()

    signing_key = _sign(
        _sign(_sign(_sign(f"AWS4{secret}".encode(), date_stamp), region), service),
        "aws4_request",
    )
    signature = hmac.new(signing_key, string_to_sign.encode(), hashlib.sha256).hexdigest()
    return f"https://{host}{canonical_uri}?{canonical_qs}&X-Amz-Signature={signature}"


@router.get("/lesson/{lesson_id}/video")
def content_lesson_video(lesson_id: str, request: Request, lang: str = "en"):
    """Verbatim lesson-video URL for one lesson, entitled like its body:
    free lessons open to anyone, premium anonymous -> 401, signed-in
    non-subscriber -> 402. `lang` fr/es serves that language's video when
    one exists, else English; the response `lang` names what was served."""
    data = load_data()
    entry = load_videos().get(lesson_id)
    if entry is None:
        raise HTTPException(status_code=404, detail="No video for this lesson.")
    user_id = _require_entitled(request, lesson_id in data["freeLessons"])
    _check_rate(_rate_key(request, user_id))
    served_lang = lang if lang in CONTENT_LANGS and lang in entry else "en"
    video = entry.get(served_lang) or entry.get("en")
    if video is None:  # defensive: map entry with no usable language
        raise HTTPException(status_code=404, detail="No video for this lesson.")
    return _json(
        {
            "lessonId": lesson_id,
            "lang": served_lang if served_lang in entry else "en",
            "url": _maybe_sign_r2(video["url"]),
            "nomusicUrl": _maybe_sign_r2(_nomusic_url(video["url"])),
            "poster": video.get("poster"),
        },
        cache="no-store",
    )


@router.get("/library-module/{module_id}")
def content_library_module(module_id: str, request: Request):
    """Legacy-library detail bodies + quiz/session answers for one module.

    The bundled src/data/modules.js now carries only public catalogue data
    (titles, terms, summaries, quiz questions/options); everything that
    teaches or answers is premium, consistent with module notes."""
    entry = load_library().get(module_id)
    if entry is None:
        raise HTTPException(status_code=404, detail="Unknown module.")
    user_id = _require_entitled(request, False)
    _check_rate(_rate_key(request, user_id))
    return _json({"moduleId": module_id, **entry}, cache="no-store")

# ---------- exams (built server-side; the client never sees the pools) ----------

#: cert id -> (tag key, domain list key, default question count). Durations and
#: pass marks stay frontend display config (src/lib/academy.js CERT_EXAMS).
CERTS = {
    "cissp": ("cissp", "cissp", 100),
    "secplus": ("secplus", "secplus", 90),
    "secplus-801": ("secplus", "secplus801", 90),
    "aws-saa": ("saa", "saa", 65),
    "cysa": ("cysa", "cysa", 85),
    "aws-security": ("awss", "awss", 65),
}


def domain_quotas(domains: list[dict], total: int) -> dict[int, int]:
    """Per-domain question quotas (largest remainder). Mirrors
    src/lib/academy.js examDomainQuotas exactly, including the stable
    fractional-part tie-break (domain order)."""
    rows = [{"id": d["id"], "exact": (d["weight"] / 100) * total, "n": 0} for d in domains]
    for r in rows:
        r["n"] = math.floor(r["exact"])
    remainder = total - sum(r["n"] for r in rows)
    by_frac = sorted(rows, key=lambda r: r["exact"] - r["n"], reverse=True)
    i = 0
    while remainder > 0:
        by_frac[i % len(by_frac)]["n"] += 1
        i += 1
        remainder -= 1
    return {r["id"]: r["n"] for r in rows}


def build_questions(cards: list[dict], pool: list[dict], count: int, rng: random.Random) -> list[dict]:
    """Build multiple-choice questions from flashcards. Distractors come from the
    card's own `wrong` list when provided, otherwise from other answers in the
    pool. Mirrors src/lib/academy.js buildQuestions."""
    picked = rng.sample(cards, min(count, len(cards))) if cards else []
    # rng.sample returns in selection order; the JS version shuffles first, which
    # is the same distribution. Keep the picked order shuffled like the JS does.
    rng.shuffle(picked)
    questions = []
    for card in picked:
        own = []
        for w in card.get("wrong") or []:
            if w != card["a"] and w not in own:
                own.append(w)
        wrong = own[:3]
        if len(wrong) < 3:
            others = [p["a"] for p in pool if p["id"] != card["id"] and p["a"] != card["a"]]
            rng.shuffle(others)
            for w in others:
                if w != card["a"] and w not in wrong:
                    wrong.append(w)
                if len(wrong) >= 3:
                    break
        options = [card["a"], *wrong]
        rng.shuffle(options)
        questions.append({"card": card, "options": options, "correct": options.index(card["a"])})
    return questions


def _question_domains(data: dict, cert_id: str) -> dict[str, int | None]:
    """Question id -> exam domain (None: not in this exam). A question has its
    deck's domain; SY0-801 adds decks and moves or drops single questions
    (src/data/academy/secplus801.js)."""
    tag_key = CERTS[cert_id][0]
    changes = data["secplus801"] if cert_id == "secplus-801" else {"decks": {}, "questions": {}}
    out = {
        c["id"]: changes["decks"].get(deck["id"]) or (deck.get(tag_key) or [None])[0]
        for deck in _deck_index(data).values() for c in deck["cards"]
    }
    return {**out, **changes["questions"]}


def _cert_pool_cards(data: dict, cert_id: str) -> list[dict]:
    """Every card that can be sampled for this cert: cards in decks tagged
    with one of the cert's domains (the by_domain pools in build_exam).

    CISSP is the exception (audit B-013): its pool is CISSP-track cards
    ONLY. Other tracks' cards tagged for a CISSP domain (Rust ownership,
    Linux file modes, Terraform workspaces, ...) are foundation practice,
    not CISSP examination items, and must never fill a CISSP exam quota —
    nor decide its served language, nor supply fallback distractors."""
    domain_of = _question_domains(data, cert_id)
    return [
        c for c in _all_cards(data)
        if domain_of[c["id"]]
        and (cert_id != "cissp" or c.get("trackId") == "cissp")
    ]


def _exam_served_lang(data: dict, cert_id: str, lang: str) -> str:
    """All-or-nothing per cert pool: `lang` only when EVERY card in the
    cert's domain pool is translated, else English. build_questions draws
    fallback distractors from other cards' answers, so a half-translated
    pool would mix languages inside one question's options — a broken
    question, unlike a flashcard deck where per-card overlay is visible.
    If any pool card lacks 3 usable own distractors, fallback answers can
    come from anywhere in the dataset, so then every card must be
    translated before the exam flips."""
    if lang not in CONTENT_LANGS:
        return "en"
    overlays = (data.get("cardsI18n") or {}).get(lang) or {}
    pool = _cert_pool_cards(data, cert_id)
    if not pool or any(c["id"] not in overlays for c in pool):
        return "en"
    if cert_id == "cissp":
        # The CISSP pool is core-only and every core card/judgment item is
        # translated fr/es, so the exam flips for real — but only on a
        # COMPLETE overlay (stem, answer, explanation, 3 usable
        # distractors). A partial overlay would serve English strings
        # under a fr/es label, so it keeps the whole exam English and the
        # start screen's English notice stays up (honest, never mixed).
        for c in pool:
            overlay = overlays[c["id"]]
            wrong = {w for w in (overlay.get("wrong") or []) if w and w != overlay.get("a")}
            if not (overlay.get("q") and overlay.get("a") and overlay.get("x")) or len(wrong) < 3:
                return "en"
    needs_fallback = any(
        len({w for w in (c.get("wrong") or []) if w != c["a"]}) < 3 for c in pool
    )
    # Fallback distractors are drawn from the cert's own pool for CISSP
    # (core only, see build_exam) and from the whole dataset for the other
    # certs, so the translation-completeness requirement follows suit.
    fallback_pool = pool if cert_id == "cissp" else _all_cards(data)
    if needs_fallback and any(c["id"] not in overlays for c in fallback_pool):
        return "en"
    if cert_id == "cissp":
        # Judgment questions are part of the CISSP exam in every language:
        # the exam only flips when every one of them has a complete overlay
        # in `lang`, so a fr/es exam never silently drops them or mixes
        # English judgment questions into a translated exam.
        phase2 = data.get("cisspPhase2") or {}
        judgment = phase2.get("judgmentQuestions") or []
        j_overlays = (phase2.get("judgmentI18n") or {}).get(lang) or {}
        if any(q["id"] not in j_overlays for q in judgment):
            return "en"
    return lang


def _cissp_relevance_tier(card: dict) -> str:
    """CISSP relevance tier: CISSP-track cards are core; cards from other
    tracks tagged for a domain are supplementary. Since audit B-013
    (2026-12-21) supplementary cards are EXCLUDED from the CISSP exam
    entirely — the tier is still reported per question (always "core" in
    a built exam) so clients/history keep a stable field, and so a
    regression that lets a supplementary card in is visible in the
    payload instead of silent."""
    return "core" if card.get("trackId") == "cissp" else "supplementary"


def _judgment_question_view(q: dict, lang: str = "en", overlay: dict | None = None, include_answers: bool = True) -> dict:
    """One reviewed judgment question in the exam question shape. Authored
    option order is preserved (correct positions are deliberately varied
    across the set), and every option's rationale rides along for review.

    With a fr/es `overlay` (cisspPhase2.judgmentI18n[lang][id], same UUID,
    options in authored order) the stem/options/rationales/takeaway are the
    translated strings and `language` names what was served; identity,
    domain, objective and `correct` are language-neutral and unchanged.
    Without an overlay the English original is served as "en". The
    diagnostic questions take the same path with their own overlay
    (cisspPhase2.diagnosticI18n)."""
    served = overlay if (lang in CONTENT_LANGS and overlay) else None
    stem = served["stem"] if served else q["stem"]
    takeaway = served["takeaway"] if served else q["takeaway"]
    raw_options = served["options"] if served else q["options"]
    options = [o["text"] for o in raw_options]
    view = {
        "id": q["id"],
        "domain": q["domain"],
        "card": {
            "id": q["id"],
            "deckId": "cissp-judgment",
            "trackId": "cissp",
            "q": stem,
        },
        "options": options,
        "relevanceTier": "core",
        "judgment": True,
        "diagnostic": bool(q.get("diagnostic")),
        "lessonId": q.get("lessonId"),
        "objectiveId": q["objectiveId"],
        "outlineVersion": q["outlineVersion"],
        "difficulty": q["difficulty"],
        "language": lang if served else q.get("language", "en"),
        "translationsPending": list(q.get("translationsPending") or []),
    }
    if include_answers:
        view["card"]["a"] = options[q["correctIndex"]]
        view["card"]["x"] = takeaway
        view["correct"] = q["correctIndex"]
        view["takeaway"] = takeaway
        view["optionRationales"] = [o["rationale"] for o in raw_options]
    return view



#: Reviewed judgment questions served per CISSP domain per exam. The pool
#: holds 8 per domain in every domain (64 total); serving 2 per domain
#: rotates every pool
#: between attempts, and seen-question deprioritisation (below)
#: prefers questions a learner has not just seen. The sampler iterates
#: every domain quota, so new domains rotate in with no wiring change.
JUDGMENT_PER_DOMAIN = 2


def _deprioritise_seen(items: list, seen_ids: set, rng: random.Random) -> list:
    """Shuffle, then stable-partition unseen before seen.

    Seen items are deprioritised, never excluded: when a pool is smaller
    than the quota (or everything is seen) they still fill the exam, so
    quotas, relevance tiers and shortfall behaviour are unchanged."""
    out = list(items)
    rng.shuffle(out)
    if not seen_ids:
        return out
    return [i for i in out if i["id"] not in seen_ids] + [i for i in out if i["id"] in seen_ids]


def _seen_question_ids(state: dict, cert_id: str) -> set:
    """Question ids a learner has seen in prior exams for this cert, read
    from the existing progress JSON (no schema change): the current/last
    exam session's questions plus `questionIds` recorded on recent history
    attempts (frontend keeps them on the 3 newest attempts only, bounding
    progress size). Defensive throughout — malformed state means no seen
    ids, never an error."""
    if not isinstance(state, dict):
        return set()
    if cert_id == "cissp":
        session, history = state.get("exam"), state.get("exams")
    elif cert_id in SECPLUS_CERTS:
        session, history = state.get("secplusExam"), state.get("secplusExams")
    else:
        cert_exams = state.get("certExams")
        session = cert_exams.get(cert_id) if isinstance(cert_exams, dict) else None
        history = state.get(f"{cert_id}Exams")
    seen: set = set()
    if isinstance(session, dict) and isinstance(session.get("questions"), list):
        for q in session["questions"]:
            if isinstance(q, dict) and isinstance(q.get("id"), str):
                seen.add(q["id"])
    if isinstance(history, list):
        for attempt in history:
            if isinstance(attempt, dict) and isinstance(attempt.get("questionIds"), list):
                for qid in attempt["questionIds"]:
                    if isinstance(qid, str):
                        seen.add(qid)
    return seen


def _load_seen_question_ids(user_id: str | None, cert_id: str) -> set:
    """Seen ids from the learner's stored progress row. Any failure
    (no row, DB unavailable, malformed state) degrades to an empty set:
    a progress problem must never break building an exam."""
    if not user_id:
        return set()
    try:
        import db
        from db_models import Progress

        with db.SessionLocal() as session:
            row = session.get(Progress, user_id)
            state = row.state if row else {}
        return _seen_question_ids(state or {}, cert_id)
    except Exception:
        log.warning("seen-question lookup failed; building exam without it", exc_info=True)
        return set()


#: Both Security+ versions share one session and one history in the progress JSON.
SECPLUS_CERTS = ("secplus", "secplus-801")

#: Smallest share of each SY0-801 domain that covers what the new version added.
#: Without it the much larger SY0-701 pool often leaves no AI question at all.
NEW_801_SHARE = 0.25

#: Hands-on tasks at the start of a Security+ exam, each from a different domain.
EXAM_TASKS = 4


def _task_question(task: dict, lang: str, rng: random.Random) -> dict:
    """One hands-on task as an exam question. `correct` is a list: the right
    option for each row. `options` stays empty so an older app that syncs
    this exam can still open it."""
    text = task[lang if lang in CONTENT_LANGS else "en"]
    choices = text["choices"]
    shared = isinstance(choices[0], str)
    order = rng.sample(range(len(choices)), len(choices)) if shared else None
    rows, correct = [], []
    for i, label in enumerate(text["rows"]):
        row = choices if shared else choices[i]
        row_order = order or rng.sample(range(len(row)), len(row))
        rows.append({"label": label, "options": [row[j] for j in row_order]})
        correct.append(row_order.index(task["answers"][i]))
    return {
        "id": task["id"],
        "domain": task["domain"],
        "card": {"id": task["id"], "deckId": "secplus-tasks", "trackId": "security",
                 "q": text["prompt"], "a": "", "x": text["x"]},
        "task": {"exhibit": text.get("exhibit"), "rows": rows},
        "options": [],
        "correct": correct,
    }


def build_exam(data: dict, cert_id: str, count: int | None = None, rng: random.Random | None = None,
               lang: str = "en", seen_ids: set | None = None, tasks: bool = False) -> dict:
    """Build one timed exam: domain-weighted sampling without replacement, option
    order and question order shuffled. Returns { questions, quotas, shortfalls,
    lang } where each question is { id, domain, card, options, correct }. The
    card in each question carries q/a/x but NOT its `wrong` list (the server
    already built the options). Mirrors the JS builders in src/lib/academy.js.

    `lang` fr/es overlays the WHOLE pool before sampling (all-or-nothing
    per cert — see _exam_served_lang); until the pool is complete the full
    English exam is served with lang "en". The `correct` index logic is
    untouched: it indexes options built from the overlaid strings.

    `seen_ids` (cards/questions from the learner's prior exams) are
    deprioritised within every pool — unseen first, seen only as filler —
    so repeat exams recycle less. They are never excluded, and domain
    quotas / relevance tiers are unchanged.

    `tasks` opens a Security+ exam with hands-on tasks, each taking the place
    of one question in its domain, in the language asked for."""
    if cert_id not in CERTS:
        raise KeyError(f"unknown cert exam: {cert_id}")
    served_lang = _exam_served_lang(data, cert_id, lang)
    if served_lang != "en":
        data = _data_with_card_overlay(data, served_lang)
    _, domain_key, default_count = CERTS[cert_id]
    total = count or default_count
    domains = data["domains"][domain_key]
    rng = rng or random.Random()
    seen_ids = seen_ids or set()
    quotas = domain_quotas(domains, total)

    domain_of = _question_domains(data, cert_id)
    cards = _all_cards(data)
    by_domain: dict[int, list[dict]] = {}
    for card in cards:
        dom = domain_of[card["id"]]
        if dom:
            by_domain.setdefault(dom, []).append(card)

    # CISSP: 100% CISSP material (audit B-013). Quotas above come from
    # the CURRENT production ISC2 weights (outline effective 15 April
    # 2024: 16/10/13/13/13/12/13/10 — NOT the 15 April 2027 weights) and
    # are not touched. Every quota is filled only by reviewed judgment
    # questions (core) plus CISSP-track cards (core): other tracks'
    # domain-tagged cards never enter, not even as shortfall filler — a
    # domain whose core supply ever fell short would serve short and be
    # named in `shortfalls`, rather than pad the exam with non-CISSP
    # trivia and call the score a CISSP result. Judgment questions are
    # included first within their domain quota, in the served language:
    # English originals in an English exam, the fr/es overlay in a fr/es
    # exam (the all-or-nothing flip in _exam_served_lang guarantees every
    # core card and judgment question is translated before a fr/es CISSP
    # exam serves).
    phase2 = data.get("cisspPhase2") or {}
    judgment_by_domain: dict[int, list[dict]] = {}
    if cert_id == "cissp":
        for q in phase2.get("judgmentQuestions") or []:
            judgment_by_domain.setdefault(q["domain"], []).append(q)

    picked_tasks: dict[int, dict] = {}
    if tasks and cert_id in SECPLUS_CERTS:
        for task in _deprioritise_seen(data.get("secplusTasks") or [], seen_ids, rng):
            task = {**task, "domain": domain_of.get(task["id"]) or task["domain"]}
            if len(picked_tasks) < EXAM_TASKS and quotas[task["domain"]]:
                picked_tasks.setdefault(task["domain"], task)

    picked: list[tuple[dict, int]] = []
    picked_judgment: list[dict] = []
    shortfalls: list[int] = []
    for d in domains:
        quota = quotas[d["id"]] - (d["id"] in picked_tasks)
        pool = list(by_domain.get(d["id"], []))
        if cert_id == "cissp":
            judgment = _deprioritise_seen(judgment_by_domain.get(d["id"], []), seen_ids, rng)
            take_judgment = judgment[: min(quota, JUDGMENT_PER_DOMAIN)]
            picked_judgment.extend(take_judgment)
            remaining = quota - len(take_judgment)
            # Defence in depth: filter to core here as well as in the
            # pool construction, so no future pool change can quietly
            # re-admit supplementary cards into a CISSP exam.
            core = _deprioritise_seen(
                [c for c in pool if _cissp_relevance_tier(c) == "core"], seen_ids, rng)
            take = core[:remaining]
            picked.extend((c, d["id"]) for c in take)
            if len(take) + len(take_judgment) < quota:
                shortfalls.append(d["id"])
        else:
            pool = _deprioritise_seen(pool, seen_ids, rng)
            if cert_id == "secplus-801":
                new = [c for c in pool if c["deckId"] in data["secplus801"]["decks"]][: round(quota * NEW_801_SHARE)]
                pool = new + [c for c in pool if c not in new]
            take = pool[:quota]
            picked.extend((c, d["id"]) for c in take)
            if len(take) < quota:
                shortfalls.append(d["id"])
    if shortfalls and cert_id != "cissp":
        # Other certs keep the global-pool shortfall filler. CISSP never
        # pads: a short CISSP exam stays short, with the short domains
        # named in `shortfalls`, instead of importing other tracks'
        # cards (or core cards from the wrong domain, which would falsify
        # the per-domain report).
        seen = {c["id"] for c, _ in picked}
        missing = total - len(picked) - len(picked_judgment) - len(picked_tasks)
        rest = _deprioritise_seen([c for c in cards if c["id"] not in seen], seen_ids, rng)
        for card in rest[:missing]:
            picked.append((card, domain_of[card["id"]] or shortfalls[0]))

    # Fallback distractors (only used when a card lacks 3 own `wrong`
    # options) come from the CISSP core pool for CISSP — never another
    # track's answers — and from the whole dataset for the other certs.
    distractor_pool = (
        [c for c in cards if _cissp_relevance_tier(c) == "core"]
        if cert_id == "cissp" else cards
    )
    questions = []
    for card, domain in picked:
        q = build_questions([card], distractor_pool, 1, rng)[0]
        question = {
            "id": card["id"],
            "domain": domain,
            "card": {
                "id": card["id"],
                "deckId": card["deckId"],
                "trackId": card["trackId"],
                "q": card["q"],
                "a": card["a"],
                "x": card.get("x"),
            },
            "options": q["options"],
            "correct": q["correct"],
        }
        if cert_id == "cissp":
            question["relevanceTier"] = _cissp_relevance_tier(card)
        questions.append(question)
    j_overlays = (phase2.get("judgmentI18n") or {}).get(served_lang) or {}
    questions.extend(
        _judgment_question_view(q, served_lang, j_overlays.get(q["id"]))
        for q in picked_judgment
    )
    rng.shuffle(questions)
    questions = [_task_question(t, lang, rng) for t in picked_tasks.values()] + questions
    result = {"questions": questions, "quotas": quotas, "shortfalls": shortfalls, "lang": served_lang}
    if cert_id == "cissp":
        # Composition, reported so the 100%-core guarantee is checkable
        # from the payload itself (and so any regression is visible):
        # judgment + CISSP-track cards, zero supplementary, per-domain
        # counts exactly the ISC2-weighted quotas when no shortfall.
        result["composition"] = {
            "core": sum(1 for q in questions if q.get("relevanceTier") == "core"),
            "supplementary": sum(1 for q in questions if q.get("relevanceTier") != "core"),
            "judgment": len(picked_judgment),
            "cards": len(questions) - len(picked_judgment),
            "perDomain": {
                d["id"]: sum(1 for q in questions if q["domain"] == d["id"])
                for d in domains
            },
            "outlineVersion": "2024-04-15",
        }
    return result


@router.get("/cissp-phase2")
def content_cissp_phase2(request: Request):
    """CISSP Phase 2 map for subscribers: versioned objective map (current
    production outline vs 15 April 2027, kept separate), relevance tiers
    and the scenario backlog. Judgment-question bodies are NOT served
    here — they arrive only inside a built exam."""
    data = load_data()
    user_id = _require_entitled(request, False)
    _check_rate(_rate_key(request, user_id))
    phase2 = data.get("cisspPhase2") or {}
    return _json(
        {
            "objectiveMap": phase2.get("objectiveMap"),
            "relevance": phase2.get("relevance"),
            "scenarioBacklog": phase2.get("scenarioBacklog") or [],
            "judgmentQuestionCount": len(phase2.get("judgmentQuestions") or []),
            "diagnosticQuestionCount": len(phase2.get("diagnosticQuestions") or []),
        },
        cache="no-store",
    )


def _diagnostic_served_lang(data: dict, lang: str) -> str:
    """All-or-nothing like the exam flip: fr/es only when EVERY diagnostic
    question has a complete overlay in `lang`, else English — a partial
    overlay must never mix languages inside one diagnostic. Unknown
    languages serve English."""
    if lang not in CONTENT_LANGS:
        return "en"
    phase2 = data.get("cisspPhase2") or {}
    questions = phase2.get("diagnosticQuestions") or []
    overlays = (phase2.get("diagnosticI18n") or {}).get(lang) or {}
    if not questions or any(q["id"] not in overlays for q in questions):
        return "en"
    return lang


def build_diagnostic(data: dict, rng: random.Random | None = None, lang: str = "en") -> dict:
    """The 62-question CISSP diagnostic pre-test: one question per
    official ISC2 objective (12/6/10/3/6/5/15/5 per domain, not
    exam-weighted, so every objective gets a readable signal), each
    mapped to a current-outline objective
    and routed to the
    lesson that teaches it. Authored option order is preserved; question
    order is shuffled within the whole set. `lang` fr/es serves the
    translated overlay (diagnosticI18n, same UUIDs/option order) when it
    is complete; the response `lang` names what was actually served.

    Free-account funnel (Spencer, 2026-12-19): any signed-in account may
    take it, so answers/explanations are NEVER in this payload — scoring
    is server-side (score_diagnostic) and the missed-question review is
    subscriber-only."""
    rng = rng or random.Random()
    phase2 = data.get("cisspPhase2") or {}
    served_lang = _diagnostic_served_lang(data, lang)
    overlays = (phase2.get("diagnosticI18n") or {}).get(served_lang) or {}
    questions = [_judgment_question_view(q, served_lang, overlays.get(q["id"]),
                                         include_answers=False)
                 for q in phase2.get("diagnosticQuestions") or []]
    rng.shuffle(questions)
    quotas = {}
    for q in questions:
        quotas[q["domain"]] = quotas.get(q["domain"], 0) + 1
    return {"questions": questions, "quotas": quotas, "lang": served_lang,
            "objectiveMap": (phase2.get("objectiveMap") or {}).get("current")}


def score_diagnostic(data: dict, answers: dict, include_review: bool, lang: str = "en") -> dict:
    """Score a finished diagnostic server-side. The free breakdown is
    DOMAIN-level only (score, ranked domains, missedCount, domain study
    plan): per-objective pass/fail (`weakObjectives`, objective-routed
    study plan) is subscriber-only, because one question per objective
    made the free response an answer-key oracle — flip one answer, watch
    one objective appear/disappear, recover all 62 keys in ~186 requests.
    `missed` carries correct answers + explanations only when
    include_review (subscriber/owner), else it is empty and
    reviewEntitled is False. `lang` fr/es serves the missed review from
    the translated overlay; scoring itself is language-neutral
    (correctIndex never moves). The response `lang` names what was
    served. Mirrors src/lib/cisspDiagnostic.js ranking."""
    phase2 = data.get("cisspPhase2") or {}
    questions = phase2.get("diagnosticQuestions") or []
    domains = {d["id"]: d for d in data["domains"]["cissp"]}
    titles = {}
    for d in ((phase2.get("objectiveMap") or {}).get("current") or {}).get("domains") or []:
        for o in d.get("objectives") or []:
            titles[o["id"]] = o["title"]
    per_domain = {i: {"domain": i, "title": d["title"], "weight": d["weight"],
                      "total": 0, "correct": 0, "pct": 0} for i, d in domains.items()}
    per_objective = {}
    missed = []
    correct = 0
    for q in questions:
        pd = per_domain.setdefault(q["domain"], {"domain": q["domain"],
            "title": f"Domain {q['domain']}", "weight": 0, "total": 0, "correct": 0, "pct": 0})
        po = per_objective.setdefault(q["objectiveId"], {
            "objectiveId": q["objectiveId"], "title": titles.get(q["objectiveId"], q["objectiveId"]),
            "domain": q["domain"], "lessonId": q.get("lessonId"),
            "total": 0, "correct": 0, "pct": 0})
        pd["total"] += 1
        po["total"] += 1
        if answers.get(q["id"]) == q["correctIndex"]:
            correct += 1
            pd["correct"] += 1
            po["correct"] += 1
        else:
            missed.append(q)
    for row in list(per_domain.values()) + list(per_objective.values()):
        row["pct"] = round(row["correct"] / row["total"] * 100) if row["total"] else 0
    ranked = sorted(per_domain.values(), key=lambda r: (r["pct"], -r["weight"], r["domain"]))
    weak = sorted((r for r in per_objective.values() if r["correct"] < r["total"]),
                  key=lambda r: (per_domain[r["domain"]]["pct"], r["pct"], r["domain"], r["objectiveId"]))
    study_plan, seen_lessons = [], set()
    for po in weak:
        if not po["lessonId"] or po["lessonId"] in seen_lessons:
            continue
        seen_lessons.add(po["lessonId"])
        study_plan.append({"lessonId": po["lessonId"], "domain": po["domain"],
            "objectives": [w["objectiveId"] for w in weak if w["lessonId"] == po["lessonId"]]})
    total = len(questions)
    served_lang = _diagnostic_served_lang(data, lang)
    overlays = (phase2.get("diagnosticI18n") or {}).get(served_lang) or {}
    if include_review:
        return {
            "lang": served_lang,
            "total": total, "correct": correct,
            "pct": round(correct / total * 100) if total else 0,
            "rankedDomains": ranked, "weakObjectives": weak, "studyPlan": study_plan,
            "breakdownLevel": "objective",
            "missed": [_judgment_question_view(q, served_lang, overlays.get(q["id"]))
                       for q in missed],
            "missedCount": len(missed), "reviewEntitled": True,
        }
    # Free account: domain-level only. The study plan aggregates weak
    # objectives by domain (weakest domain first, one routed lesson per
    # domain) and carries NO objective ids, so the response cannot say
    # which objective — let alone which answer — was wrong.
    domain_plan, seen_domains = [], set()
    for po in weak:
        if po["domain"] in seen_domains or not po["lessonId"]:
            continue
        seen_domains.add(po["domain"])
        domain_plan.append({"domain": po["domain"], "lessonId": po["lessonId"],
                            "objectives": []})
    return {
        "lang": served_lang,
        "total": total, "correct": correct,
        "pct": round(correct / total * 100) if total else 0,
        "rankedDomains": ranked, "weakObjectives": [], "studyPlan": domain_plan,
        "breakdownLevel": "domain",
        "missed": [],
        "missedCount": len(missed), "reviewEntitled": False,
    }


@router.get("/cissp-diagnostic")
def content_cissp_diagnostic(request: Request, lang: str = "en"):
    """Diagnostic pre-test for any signed-in (free) account; answers withheld.
    ?lang=fr|es serves the translated overlay, unknown values serve English."""
    data = load_data()
    user_id = _require_signed_in(request)
    _check_rate(_rate_key(request, user_id))
    return _json({"cert": "cissp-diagnostic", "reviewEntitled": is_subscribed(user_id),
                  **build_diagnostic(data, lang=lang)}, cache="no-store")


#: Scored diagnostic attempts per account per day. Generous for legit
#: retakes; together with the domain-level free breakdown it closes the
#: answer-key oracle (domain counts alone would still leak one bit per
#: flipped answer, so volume has to be capped too). In-memory like the
#: other rate limits — a backend restart resets the day, which is fine:
#: the cap is a speed bump on bulk extraction, not a billing control.
DIAGNOSTIC_SCORE_DAILY_LIMIT = int(os.getenv("DIAGNOSTIC_SCORE_DAILY_LIMIT", "10"))
_diagnostic_score_hits: dict[str, deque] = {}


def _check_diagnostic_score_cap(user_id: str, now: Optional[float] = None) -> None:
    now = now or time.time()
    q = _diagnostic_score_hits.setdefault(user_id, deque())
    while q and q[0] <= now - 86400:
        q.popleft()
    if len(q) >= DIAGNOSTIC_SCORE_DAILY_LIMIT:
        retry = int(q[0] + 86400 - now) + 1
        raise HTTPException(
            status_code=429,
            detail="Diagnostic attempt limit reached for today. Try again tomorrow.",
            headers={"Retry-After": str(retry)},
        )
    q.append(now)

@router.post("/cissp-diagnostic/score")
async def content_cissp_diagnostic_score(request: Request, lang: str = "en"):
    """Score server-side: domain breakdown free, per-objective breakdown +
    missed-question review subscriber-only, scored attempts capped/day."""
    data = load_data()
    user_id = _require_signed_in(request)
    _check_rate(_rate_key(request, user_id))
    _check_diagnostic_score_cap(user_id)
    try:
        body = await request.json()
    except Exception:
        body = None
    answers = body.get("answers") if isinstance(body, dict) else None
    if not isinstance(answers, dict):
        raise HTTPException(status_code=422, detail="answers must be an object.")
    answers = {k: v for k, v in answers.items() if isinstance(k, str) and isinstance(v, int)}
    return _json(score_diagnostic(data, answers, is_subscribed(user_id), lang=lang),
                 cache="no-store")


@router.get("/exam/{cert_id}")
def content_exam(cert_id: str, request: Request, count: int | None = None, lang: str = "en",
                 tasks: bool = False):
    data = load_data()
    if cert_id not in CERTS:
        raise HTTPException(status_code=404, detail="Unknown exam.")
    user_id = _require_entitled(request, False)  # every sim is premium content
    _check_rate(_rate_key(request, user_id))
    _, _, default_count = CERTS[cert_id]
    if count is not None:
        count = max(1, min(count, default_count))
    # Deprioritise cards/questions from this learner's prior exams (read
    # from their existing progress JSON; degrades to none on any failure).
    exam = build_exam(data, cert_id, count, lang=lang, tasks=tasks,
                      seen_ids=_load_seen_question_ids(user_id, cert_id))
    return _json({"cert": cert_id, **exam}, cache="no-store")


@router.get("/exam/{cert_id}/lang")
def content_exam_lang(cert_id: str, request: Request, lang: str = "en"):
    """Served language for one cert's exam pool in `lang`, no exam built.

    Same entitlement as the exam itself. The fr/es start screen shows its
    English notice from this, so the notice is definitive before starting
    and disappears on its own once the pool flips to translated."""
    data = load_data()
    if cert_id not in CERTS:
        raise HTTPException(status_code=404, detail="Unknown exam.")
    user_id = _require_entitled(request, False)
    _check_rate(_rate_key(request, user_id))
    return _json(
        {"cert": cert_id, "requestedLang": lang,
         "lang": _exam_served_lang(data, cert_id, lang)},
        cache="no-store",
    )
