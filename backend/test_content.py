"""Tests for the entitled content API (backend/content.py, P0-1 remediation).

The paywall is enforced server-side: premium lesson bodies, card answers,
module notes and exam questions are served here only after an entitlement
check. These tests prove the boundary with the real dataset
(backend/data/content.json) — anonymous 401s, signed-in free 402s, subscriber
200s — and that the server-side exam builder matches the JS builders it
replaces (quotas, sampling, pool composition).
"""
import os
import sys
from pathlib import Path

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient  # noqa: E402

import content as content_mod  # noqa: E402
import db  # noqa: E402
import main  # noqa: E402
from auth.identity import OAuthIdentity, upsert_identity  # noqa: E402
from auth.sessions import COOKIE_NAME, create_session  # noqa: E402
from db_models import Progress, Subscription  # noqa: E402

client = TestClient(main.app)

# Audit canary set (deliverable 03, F-01): verbatim premium strings.
CANARIES = [
    "Bell-LaPadula enforces confidentiality",
    "Treat it as likely C2 beaconing",
    "A control should never cost more than the value of the asset it protects",
    "What is the goal of a Business Continuity Plan",
    "four canons of the ISC2 Code of Ethics",
    "NetFlow shows a workstation opening an HTTPS connection",
]

#: Decks that remain CISSP D8-primary and are genuinely SDLC-security content
#: (audit F-04 post-fix state, ported from src/lib/academy.pool-audit.test.js).
SDLC_SECURITY_D8_DECKS = {
    "cissp-d8", "cissp-d8b", "cissp-cap-d8", "cy-web", "ai-security", "cpp-safety",
    "rust-ownership", "rust-concurrency", "docker-optimization-security",
    "k8s-security", "sec-ai-apps", "sec-801-ai", "sec-801-attacks", "sec-801-defence",
    # Added by the 2026-11 educational audit, which retagged decks to their
    # CISSP domain: application attacks (XSS, SQLi) and database security
    # are D8 software development security.
    "secplus-social-web-scenarios", "sql-transactions-security",
}


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    content_mod._hits.clear()


def _signed_in(sub="u1", email="u1@example.com"):
    with db.SessionLocal() as s:
        user = upsert_identity(s, OAuthIdentity("google", sub, email, True, "U"))
        raw = create_session(s, user.id)
        s.commit()
        uid = user.id
    return {COOKIE_NAME: raw}, uid


def _set_sub(uid, status="active", customer="cus_test_1"):
    with db.SessionLocal() as s:
        s.merge(
            Subscription(
                user_id=uid,
                stripe_customer_id=customer,
                stripe_subscription_id="sub_test_1",
                status=status,
                current_period_end=None,
            )
        )
        s.commit()


def _subscriber():
    cookies, uid = _signed_in()
    _set_sub(uid, "active")
    return cookies, uid


# ---------- catalog (public structure, no bodies) ----------


def test_catalog_anonymous_has_no_premium_bodies():
    r = client.get("/api/content/catalog")
    assert r.status_code == 200
    body = r.text
    for canary in CANARIES:
        assert canary not in body
    data = r.json()
    assert data["counts"] == {"decks": 231, "cards": 3474, "lessons": 231, "notes": 426}
    assert data["freeDecks"] == ["net-osi", "cy-linux", "py-basics", "lx-cli", "cl-concepts"]
    assert data["freeLessons"] == ["net-osi", "sec-concepts", "py-basics", "lx-cli", "cl-concepts"]
    # Structure is complete (ids + counts) but premium decks carry stubs only.
    decks = [d for t in data["tracks"] for tier in t["tiers"] for d in tier["decks"]]
    assert len(decks) == 231
    premium = [d for d in decks if d["id"] not in data["freeDecks"]]
    assert all("q" not in c for d in premium for c in d["cards"])
    assert all(len(d["cards"]) > 0 for d in premium)  # ids + count still present
    free = [d for d in decks if d["id"] in data["freeDecks"]]
    assert sum(len(d["cards"]) for d in free) == 57


# ---------- decks ----------


def test_free_deck_is_public_anonymous():
    r = client.get("/api/content/deck/net-osi")
    assert r.status_code == 200
    data = r.json()
    assert data["deck"]["id"] == "net-osi"
    assert len(data["cards"]) == 12
    assert all(c["q"] and c["a"] for c in data["cards"])
    assert len(data["puzzles"]) == 2  # free deck keeps its puzzles


def test_premium_deck_anonymous_401_free_user_402_subscriber_200():
    r = client.get("/api/content/deck/sec-threats")
    assert r.status_code == 401
    cookies, _ = _signed_in()
    r = client.get("/api/content/deck/sec-threats", cookies=cookies)
    assert r.status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/deck/sec-threats", cookies=cookies)
    assert r.status_code == 200
    data = r.json()
    assert len(data["cards"]) == 14
    assert all(c["q"] and c["a"] and len(c["wrong"]) == 3 for c in data["cards"])


def test_unknown_deck_404():
    assert client.get("/api/content/deck/no-such-deck").status_code == 404


# ---------- lessons ----------


def test_free_lesson_is_public_anonymous():
    r = client.get("/api/content/lesson/net-osi")
    assert r.status_code == 200
    data = r.json()
    assert len(data["content"]["overview"]) >= 1
    assert len(data["content"]["learn"]) >= 2
    assert data["cipherNote"]  # net-osi has a free cypher note


def test_newly_free_lessons_are_public_anonymous():
    # Free-tier unification (2026-11-11): lx-cli and cl-concepts joined the
    # free lessons; they must be readable without signing in.
    for lesson_id in ("lx-cli", "cl-concepts"):
        r = client.get(f"/api/content/lesson/{lesson_id}")
        assert r.status_code == 200, lesson_id
        assert len(r.json()["content"]["learn"]) >= 2


def test_premium_lesson_gating_and_canary():
    r = client.get("/api/content/lesson/cissp-d3")
    assert r.status_code == 401
    cookies, _ = _signed_in()
    r = client.get("/api/content/lesson/cissp-d3", cookies=cookies)
    assert r.status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/cissp-d3", cookies=cookies)
    assert r.status_code == 200
    # The premium body is really served (not an empty shell).
    assert "Bell-LaPadula enforces confidentiality" in r.text


def test_premium_cypher_note_travels_with_the_lesson():
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/net-switch-route", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["cipherNote"] == (
        "Longest prefix match is decided before administrative distance — "
        "a /24 beats a /16 even from a more trusted source."
    )


def test_unknown_lesson_404():
    assert client.get("/api/content/lesson/no-such-lesson").status_code == 404


# ---------- lesson slide decks (carousel, 2026-11-23) ----------
# The derived deck rides inside the lesson object, so the entitled lesson
# endpoint serves it with exactly the lesson's own gating. Written BEFORE
# the derivation and observed failing on the pristine dataset (no `slides`).

SLIDE_TEMPLATES = {"roadmap", "layers", "compare", "terms", "keywords", "text"}


def _lesson_paragraphs(content):
    paragraphs = list(content.get("overview") or [])
    for section in content.get("learn") or []:
        paragraphs += [p for p in section.get("body") or [] if isinstance(p, str)]
    return paragraphs


def test_free_lesson_response_includes_slides():
    r = client.get("/api/content/lesson/net-osi")
    assert r.status_code == 200
    content = r.json()["content"]
    slides = content["slides"]
    assert 3 <= len(slides) <= 5
    assert slides[0]["title"] == "Overview"
    assert slides[0]["caption"] in content["overview"]
    paragraphs = _lesson_paragraphs(content)
    for slide in slides:
        assert slide["caption"] in paragraphs
        assert slide["diagram"]["template"] in SLIDE_TEMPLATES


def test_premium_lesson_slides_are_gated():
    r = client.get("/api/content/lesson/cissp-d3")
    assert r.status_code == 401
    cookies, _ = _signed_in()
    r = client.get("/api/content/lesson/cissp-d3", cookies=cookies)
    assert r.status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/cissp-d3", cookies=cookies)
    assert r.status_code == 200
    content = r.json()["content"]
    slides = content["slides"]
    assert 3 <= len(slides) <= 5
    paragraphs = _lesson_paragraphs(content)
    assert all(s["caption"] in paragraphs for s in slides)


def test_catalog_counts_still_report_227_lessons():
    r = client.get("/api/content/catalog")
    assert r.status_code == 200
    assert r.json()["counts"]["lessons"] == 231


# ---------- notes ----------


def test_note_is_subscriber_only():
    r = client.get("/api/content/note/m2-1")
    assert r.status_code == 401
    cookies, _ = _signed_in()
    r = client.get("/api/content/note/m2-1", cookies=cookies)
    assert r.status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/note/m2-1", cookies=cookies)
    assert r.status_code == 200
    assert "Hardware is every physical component you can touch" in r.json()["body"]


def test_unknown_note_404():
    cookies, _ = _subscriber()
    assert client.get("/api/content/note/no-such-note", cookies=cookies).status_code == 404


# ---------- exams ----------


def test_exam_requires_subscription():
    r = client.get("/api/content/exam/cissp")
    assert r.status_code == 401
    cookies, _ = _signed_in()
    r = client.get("/api/content/exam/cissp", cookies=cookies)
    assert r.status_code == 402


def test_exam_unknown_cert_404():
    cookies, _ = _subscriber()
    assert client.get("/api/content/exam/nope", cookies=cookies).status_code == 404


def test_exam_shape_and_quotas_all_certs():
    cookies, _ = _subscriber()
    for cert_id, count in [
        ("cissp", 100), ("secplus", 90), ("secplus-801", 90), ("aws-saa", 65), ("cysa", 85), ("aws-security", 65),
    ]:
        for _ in range(3):  # three builds, like the JS pool-audit test
            r = client.get(f"/api/content/exam/{cert_id}", cookies=cookies)
            assert r.status_code == 200
            data = r.json()
            assert data["shortfalls"] == []
            assert sum(data["quotas"].values()) == count
            assert len(data["questions"]) == count
            for q in data["questions"]:
                assert len(q["options"]) == 4
                assert 0 <= q["correct"] < 4
                assert q["card"]["q"] and q["card"]["a"]
                assert "wrong" not in q["card"]  # options already built server-side


def test_exam_count_clamped_to_cert_default():
    cookies, _ = _subscriber()
    r = client.get("/api/content/exam/cissp?count=500", cookies=cookies)
    assert len(r.json()["questions"]) == 100
    r = client.get("/api/content/exam/cissp?count=10", cookies=cookies)
    assert len(r.json()["questions"]) == 10


def test_owner_bypass_gets_premium_without_subscription(monkeypatch):
    monkeypatch.setenv("BILLING_OWNER_EMAILS", "owner@example.com")
    cookies, _ = _signed_in(sub="owner1", email="owner@example.com")
    r = client.get("/api/content/deck/sec-threats", cookies=cookies)
    assert r.status_code == 200
    r = client.get("/api/content/exam/cissp", cookies=cookies)
    assert r.status_code == 200


def test_rate_limit_429(monkeypatch):
    monkeypatch.setattr(content_mod, "RATE_LIMIT", 3)
    cookies, _ = _subscriber()
    for _ in range(3):
        assert client.get("/api/content/deck/net-osi", cookies=cookies).status_code == 200
    r = client.get("/api/content/deck/net-osi", cookies=cookies)
    assert r.status_code == 429
    assert "Retry-After" in r.headers


# ---------- exam builder: pool composition (ported from the JS pool-audit test) ----------


def _pools():
    data = content_mod.load_data()
    decks = {d["id"]: d for t in data["tracks"] for tier in t["tiers"] for d in tier["decks"]}
    cards = [c for d in decks.values() for c in d["cards"]]
    return data, decks, cards


def test_cissp_d8_pool_is_100_percent_sdlc_security():
    data, decks, cards = _pools()
    d8 = [c for c in cards if (decks[c["deckId"]].get("cissp") or [None])[0] == 8]
    assert len(d8) == 165  # 145 + the cissp-d8b deep dive (20 cards, 2026-12-19)
    assert {c["deckId"] for c in d8} <= SDLC_SECURITY_D8_DECKS


def test_cissp_d3_pool_shrunk_and_d6_grew():
    data, decks, cards = _pools()
    d3 = [c for c in cards if (decks[c["deckId"]].get("cissp") or [None])[0] == 3]
    d6 = [c for c in cards if (decks[c["deckId"]].get("cissp") or [None])[0] == 6]
    # 361 + the Security+ cloud and crypto scenario decks (50 cards), which
    # the 2026-11 audit retagged from D7 to D3 (architecture + cryptography).
    assert len(d3) == 446  # +12 audit thin-objective D3 cards, +3 sec-architecture
    assert len(d6) >= 36


def test_secplus_pools_include_the_security_track():
    data, decks, cards = _pools()
    total = sum(1 for c in cards if (decks[c["deckId"]].get("secplus") or [None])[0])
    assert total == 1080
    sec_cards = [c for c in cards if c["deckId"].startswith("sec-")]
    assert len(sec_cards) > 100
    # Built exams actually draw Security+ track cards (audit: 8-10 per 90Q exam).
    for _ in range(3):
        exam = content_mod.build_exam(data, "secplus")
        drawn = {q["card"]["deckId"] for q in exam["questions"]}
        assert drawn & {c["deckId"] for c in sec_cards}


def test_domain_quotas_match_weights_and_sum():
    data = content_mod.load_data()
    for cert_id, (_, domain_key, count) in content_mod.CERTS.items():
        quotas = content_mod.domain_quotas(data["domains"][domain_key], count)
        assert sum(quotas.values()) == count
    cissp = content_mod.domain_quotas(data["domains"]["cissp"], 100)
    assert cissp == {d["id"]: d["weight"] for d in data["domains"]["cissp"]}


# ---------- lesson i18n (phase 2: Security+ fr/es) ----------


def test_free_lesson_serves_french_and_spanish():
    r = client.get("/api/content/lesson/sec-concepts?lang=fr")
    assert r.status_code == 200
    data = r.json()
    assert data["lang"] == "fr"
    assert data["content"]["overview"][0].startswith("Chaque décision de sécurité")
    assert data["content"]["slides"][0]["title"] == "Vue d'ensemble"
    r = client.get("/api/content/lesson/sec-concepts?lang=es")
    assert r.json()["lang"] == "es"
    assert r.json()["content"]["overview"][0].startswith("Toda decisión de seguridad")


def test_premium_translated_lesson_stays_gated():
    # sec-malware is premium in every language.
    assert client.get("/api/content/lesson/sec-malware?lang=fr").status_code == 401
    cookies, _ = _signed_in()
    assert client.get("/api/content/lesson/sec-malware?lang=es", cookies=cookies).status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/sec-malware?lang=fr", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["lang"] == "fr"
    assert "Les logiciels malveillants sont le moyen" in r.text


def test_translated_cissp_lesson_serves_french_and_spanish():
    cookies, _ = _subscriber()
    # CISSP is now 25/25 fr/es (all eight deep dives landed
    # 2026-12-19, queue empty), served behind the entitlement gate.
    assert client.get("/api/content/lesson/cissp-d6?lang=fr").status_code == 401
    r = client.get("/api/content/lesson/cissp-d6?lang=fr", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["lang"] == "fr"
    assert r.json()["content"]["overview"][0].startswith("Le domaine 6")
    r = client.get("/api/content/lesson/cissp-cap-d8?lang=es", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["lang"] == "es"
    assert r.json()["content"]["overview"][0].startswith("Los escenarios del dominio 8")
    # Deep dives: bodies and all cards in both languages (d3b 30 and d7b 22
    # after audit thin-objective cards; the rest 20).
    for deck_id, expected_cards in (("cissp-d3b", 30), ("cissp-d4b", 20), ("cissp-d5b", 20), ("cissp-d6b", 20), ("cissp-d7b", 22), ("cissp-d8b", 20)):
        for lang, prefix in (("fr", "Objectifs couverts"), ("es", "Objetivos cubiertos")):
            r = client.get(f"/api/content/lesson/{deck_id}?lang={lang}", cookies=cookies)
            assert r.status_code == 200
            assert r.json()["lang"] == lang
            assert r.json()["content"]["overview"][0].startswith(prefix)
            r = client.get(f"/api/content/deck/{deck_id}?lang={lang}", cookies=cookies)
            assert r.status_code == 200
            assert r.json()["lang"] == lang
            assert r.json()["translatedCards"] == r.json()["cardCount"] == expected_cards


def test_translated_intro_and_network_lessons_serve_fr_es():
    # Introduction to IT (6/6) and Networking (9/9) complete fr/es.
    # net-osi is free in every language; it-hardware is premium/API-only.
    r = client.get("/api/content/lesson/net-osi?lang=fr")
    assert r.status_code == 200
    assert r.json()["lang"] == "fr"
    assert r.json()["content"]["overview"][0].startswith("Chaque conversation réseau")
    assert client.get("/api/content/lesson/it-hardware?lang=es").status_code == 401
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/it-hardware?lang=es", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["lang"] == "es"
    assert r.json()["content"]["overview"][0].startswith("Una computadora es un equipo")
    r = client.get("/api/content/lesson/net-switch-route?lang=fr", cookies=cookies)
    assert r.json()["lang"] == "fr"
    assert r.json()["content"]["overview"][0].startswith("Les commutateurs déplacent")


def test_unknown_language_falls_back_to_english_and_says_so():
    # Unknown language values serve English, never an error.
    r = client.get("/api/content/lesson/sec-concepts?lang=de")
    assert r.status_code == 200
    assert r.json()["lang"] == "en"


# ---------- flashcards/exams i18n (mechanism PR #263; first content) ----------
# The five free decks (57 cards) and the twelve Security+ decks (223 cards,
# second tranche 2026-12-17) ship fully translated fr+es; other premium
# decks are still English. Injected-overlay tests prove the contract on premium
# decks: per-card overlay with counts reported, exams all-or-nothing per
# cert pool, entitlement gate identical in every language.


def _inject_cards_i18n(monkeypatch, fr_cards, fr_decks=None):
    data = content_mod.load_data()
    fake = {
        **data,
        "cardsI18n": {"fr": fr_cards, "es": {}},
        "puzzlesI18n": {"fr": {}, "es": {}},
        "deckI18n": {"fr": fr_decks or {}, "es": {}},
    }
    monkeypatch.setattr(content_mod, "_data", fake)
    return fake


def _fr_overlay(card):
    return {
        "q": f"FR-Q {card['id']}",
        "a": f"FR-A {card['id']}",
        "x": f"FR-X {card['id']}",
        "wrong": [f"FR-W{i} {card['id']}" for i in range(len(card["wrong"]))],
    }


def test_free_deck_serves_french_and_spanish_complete():
    # First content tranche: net-osi (free) is 12/12 in fr and es, on the
    # same card UUIDs/revs as English (shared-UUID rule).
    en = client.get("/api/content/deck/net-osi").json()
    for lang, title in (("fr", "Modèles OSI et TCP/IP"), ("es", "Modelos OSI y TCP/IP")):
        r = client.get(f"/api/content/deck/net-osi?lang={lang}")
        assert r.status_code == 200
        data = r.json()
        assert data["lang"] == lang
        assert data["translatedCards"] == data["cardCount"] == 12
        assert data["deck"]["title"] == title
        assert [c["id"] for c in data["cards"]] == [c["id"] for c in en["cards"]]
        assert [c["rev"] for c in data["cards"]] == [c["rev"] for c in en["cards"]]
    # Unknown language values serve English, never an error.
    r = client.get("/api/content/deck/net-osi?lang=de")
    assert r.json()["lang"] == "en"
    assert r.json()["translatedCards"] == 0


def test_security_deck_serves_french_and_spanish_complete():
    # Second tranche: sec-iam (premium, 27 cards) is complete in fr and
    # es behind the same entitlement gate, on the same UUIDs/revs.
    assert client.get("/api/content/deck/sec-iam?lang=fr").status_code == 401
    cookies, _ = _subscriber()
    en = client.get("/api/content/deck/sec-iam", cookies=cookies).json()
    for lang, title in (("fr", "Gestion des identités et des accès"),
                        ("es", "Gestión de identidades y accesos")):
        r = client.get(f"/api/content/deck/sec-iam?lang={lang}", cookies=cookies)
        assert r.status_code == 200
        data = r.json()
        assert data["lang"] == lang
        assert data["translatedCards"] == data["cardCount"] == 27
        assert data["deck"]["title"] == title
        assert [c["id"] for c in data["cards"]] == [c["id"] for c in en["cards"]]
        assert [c["rev"] for c in data["cards"]] == [c["rev"] for c in en["cards"]]
        assert all(len(c["wrong"]) == 3 for c in data["cards"])


def test_cissp_deck_serves_french_and_spanish_complete():
    # Third tranche: cissp-d5 (premium, 26 cards) is complete in fr and
    # es behind the same entitlement gate, on the same UUIDs/revs. Since
    # audit B-013 the CISSP exam pool is the translated core pool only,
    # so the exam flips to fr/es too (all-or-nothing per pool).
    assert client.get("/api/content/deck/cissp-d5?lang=fr").status_code == 401
    cookies, _ = _subscriber()
    en = client.get("/api/content/deck/cissp-d5", cookies=cookies).json()
    for lang, title in (("fr", "Domaine 5 : Gestion des identités et des accès (13 %)"),
                        ("es", "Dominio 5: Gestión de identidades y accesos (13 %)")):
        r = client.get(f"/api/content/deck/cissp-d5?lang={lang}", cookies=cookies)
        assert r.status_code == 200
        data = r.json()
        assert data["lang"] == lang
        assert data["translatedCards"] == data["cardCount"] == 26
        assert data["deck"]["title"] == title
        assert [c["id"] for c in data["cards"]] == [c["id"] for c in en["cards"]]
        assert [c["rev"] for c in data["cards"]] == [c["rev"] for c in en["cards"]]
        assert all(len(c["wrong"]) == 3 for c in data["cards"])
    for lang in ("fr", "es"):
        r = client.get(f"/api/content/exam/cissp?count=5&lang={lang}", cookies=cookies)
        assert r.status_code == 200
        assert r.json()["lang"] == lang


def test_deck_partial_overlay_per_card_counts_and_gate(monkeypatch):
    data = content_mod.load_data()
    deck = content_mod._deck_index(data)["sec-threats"]
    first = deck["cards"][0]
    _inject_cards_i18n(
        monkeypatch,
        {first["id"]: _fr_overlay(first)},
        fr_decks={"sec-threats": {"title": "Titre FR", "summary": "Résumé FR"}},
    )
    # Premium in French is still premium: 401 anonymous, 402 free user.
    assert client.get("/api/content/deck/sec-threats?lang=fr").status_code == 401
    cookies, _ = _signed_in()
    assert client.get("/api/content/deck/sec-threats?lang=fr", cookies=cookies).status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/deck/sec-threats?lang=fr", cookies=cookies)
    assert r.status_code == 200
    body = r.json()
    # Partial deck: translated card overlaid on the SAME id, the rest
    # English, counts reported, lang still "en" (deck not complete).
    assert body["lang"] == "en"
    assert body["translatedCards"] == 1
    assert body["cardCount"] == len(deck["cards"])
    assert body["deck"]["title"] == "Titre FR"
    overlaid = [c for c in body["cards"] if c["id"] == first["id"]][0]
    assert overlaid["q"] == f"FR-Q {first['id']}"
    assert overlaid["rev"] == first["rev"]  # translation never bumps rev
    others = [c for c in body["cards"] if c["id"] != first["id"]]
    assert all(not c["q"].startswith("FR-Q") for c in others)


def test_deck_complete_overlay_reports_served_lang(monkeypatch):
    data = content_mod.load_data()
    deck = content_mod._deck_index(data)["net-osi"]
    _inject_cards_i18n(monkeypatch, {c["id"]: _fr_overlay(c) for c in deck["cards"]})
    r = client.get("/api/content/deck/net-osi?lang=fr")
    assert r.status_code == 200
    body = r.json()
    assert body["lang"] == "fr"
    assert body["translatedCards"] == body["cardCount"] == 12
    assert all(c["q"].startswith("FR-Q") for c in body["cards"])
    # Spanish has no overlay: English, reported.
    r = client.get("/api/content/deck/net-osi?lang=es")
    assert r.json()["lang"] == "en"
    assert r.json()["translatedCards"] == 0


def test_exam_lang_fallback_until_pool_complete(monkeypatch):
    cookies, _ = _subscriber()
    # The real pool is complete: a French exam.
    r = client.get("/api/content/exam/secplus?count=5&lang=fr", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["lang"] == "fr"
    assert len(r.json()["questions"]) == 5
    # Unknown language: English, never an error.
    r = client.get("/api/content/exam/secplus?count=5&lang=de", cookies=cookies)
    assert r.json()["lang"] == "en"
    # One translated pool card is not enough: all-or-nothing per cert.
    data = content_mod.load_data()
    pool = content_mod._cert_pool_cards(data, "secplus")
    _inject_cards_i18n(monkeypatch, {pool[0]["id"]: _fr_overlay(pool[0])})
    r = client.get("/api/content/exam/secplus?count=5&lang=fr", cookies=cookies)
    assert r.json()["lang"] == "en"
    assert all(not q["card"]["q"].startswith("FR-Q") for q in r.json()["questions"])


def test_exam_lang_endpoint_reports_served_lang_without_building_exam(monkeypatch):
    # The start screen's English notice keys off this: definitive before
    # starting, same entitlement as the exam, no questions in the payload.
    assert client.get("/api/content/exam/cissp/lang?lang=fr").status_code == 401
    cookies, _ = _signed_in()
    assert client.get(
        "/api/content/exam/cissp/lang?lang=fr", cookies=cookies).status_code == 402
    cookies, _ = _subscriber()
    for cert in ("cissp", "secplus", "secplus-801", "aws-saa", "cysa", "aws-security"):
        for lang in ("fr", "es"):
            r = client.get(f"/api/content/exam/{cert}/lang?lang={lang}", cookies=cookies)
            assert r.status_code == 200
            body = r.json()
            # CISSP's core-only pool is fully translated fr/es (B-013),
            # the AWS SAA pool completed 2026-12-22 (11/11 decks), the
            # CySA+ pool completed 2026-12-22 (8/8 decks) and the AWS
            # Security pool completed 2026-12-22 (10/10 decks). Security+
            # completed 2026-12-30, so every exam now serves fr/es.
            assert body == {"cert": cert, "requestedLang": lang, "lang": lang}
    assert client.get(
        "/api/content/exam/nope/lang?lang=fr", cookies=cookies).status_code == 404
    # A complete pool flips the reported lang (same all-or-nothing rule).
    data = content_mod.load_data()
    pool = content_mod._cert_pool_cards(data, "secplus")
    _inject_cards_i18n(monkeypatch, {c["id"]: _fr_overlay(c) for c in pool})
    r = client.get("/api/content/exam/secplus/lang?lang=fr", cookies=cookies)
    assert r.json()["lang"] == "fr"


def test_deck_reports_puzzle_translation_counts():
    # Practice warning covers puzzles too, not just cards.
    cookies, _ = _subscriber()
    r = client.get("/api/content/deck/cissp-d1?lang=fr", cookies=cookies)
    assert r.status_code == 200
    body = r.json()
    assert body["puzzleCount"] == len(body["puzzles"]) > 0
    assert 0 <= body["translatedPuzzles"] <= body["puzzleCount"]


def test_exam_complete_pool_serves_french_with_consistent_options(monkeypatch):
    cookies, _ = _subscriber()
    data = content_mod.load_data()
    pool = content_mod._cert_pool_cards(data, "secplus")
    _inject_cards_i18n(monkeypatch, {c["id"]: _fr_overlay(c) for c in pool})
    r = client.get("/api/content/exam/secplus?count=10&lang=fr", cookies=cookies)
    assert r.status_code == 200
    body = r.json()
    assert body["lang"] == "fr"
    assert len(body["questions"]) == 10
    for q in body["questions"]:
        assert q["card"]["q"].startswith("FR-Q")
        # Every option is French (answer + own wrongs): no language mix
        # inside a question, and `correct` still indexes the answer.
        assert all(o.startswith("FR-") for o in q["options"])
        assert q["options"][q["correct"]] == q["card"]["a"]
    # The cached English dataset was not mutated by the overlay.
    assert not pool[0]["q"].startswith("FR-Q")


# ---------- CISSP Phase 2: objective map, relevance tiers, judgment questions ----------

def test_cissp_phase2_map_is_premium_and_versions_stay_separate():
    assert client.get("/api/content/cissp-phase2").status_code == 401
    cookies, _ = _signed_in()
    assert client.get("/api/content/cissp-phase2", cookies=cookies).status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/cissp-phase2", cookies=cookies)
    assert r.status_code == 200
    data = r.json()
    current = data["objectiveMap"]["current"]
    upcoming = data["objectiveMap"]["upcoming2027"]
    assert current["version"] == "2024-04-15" and current["production"] is True
    assert upcoming["version"] == "2027-04-15" and upcoming["production"] is False
    # Production weights are the current outline's, unchanged by this slice;
    # the 2027 reweighting is recorded separately, not switched on.
    assert {d["id"]: d["weight"] for d in current["domains"]} == {
        1: 16, 2: 10, 3: 13, 4: 13, 5: 13, 6: 12, 7: 13, 8: 10}
    assert {d["id"]: d["weight"] for d in upcoming["domains"]}[1] == 13.6
    assert sum(d["weight"] for d in upcoming["domains"]) == 100
    assert data["relevance"]["weightsUnchanged"] is True
    assert data["judgmentQuestionCount"] == 64
    assert data["diagnosticQuestionCount"] == 62
    assert len(data["scenarioBacklog"]) == 2
    assert all(b["status"] == "backlog" for b in data["scenarioBacklog"])
    # Judgment bodies never ride the map endpoint.
    assert "Harborline" not in r.text
    assert "Aldergrove" not in r.text



def test_cissp_diagnostic_free_account_breakdown_free_review_gated():
    # Anonymous still 401: free means a free account, not no account.
    assert client.get("/api/content/cissp-diagnostic").status_code == 401
    assert client.post("/api/content/cissp-diagnostic/score", json={"answers": {}}).status_code == 401
    # Signed-in non-subscriber: questions served, answers withheld.
    cookies, _ = _signed_in()
    r = client.get("/api/content/cissp-diagnostic", cookies=cookies)
    assert r.status_code == 200
    data = r.json()
    assert data["lang"] == "en" and data["reviewEntitled"] is False
    questions = data["questions"]
    assert len(questions) == 62
    expected_quotas = {1: 12, 2: 6, 3: 10, 4: 3, 5: 6, 6: 5, 7: 15, 8: 5}  # one per official objective
    assert data["quotas"] == {str(d): n for d, n in expected_quotas.items()} or data["quotas"] == expected_quotas
    # Every objective covered, incl. 2.2 (the original 40 missed it:
    # Domain 2 has 6 objectives, so it carries 6 questions).
    assert {q["objectiveId"] for q in questions} == {
        o["id"] for d in data["objectiveMap"]["domains"] for o in d["objectives"]}
    assert "2.2" in {q["objectiveId"] for q in questions}
    assert len({q["id"] for q in questions}) == 62
    for q in questions:
        assert q["diagnostic"] is True
        assert q["objectiveId"].startswith(f"{q['domain']}.")
        assert q["lessonId"] and len(q["options"]) == 4
        # No answer material leaks to a free account.
        assert "correct" not in q and "takeaway" not in q and "optionRationales" not in q
        assert "a" not in q["card"] and "x" not in q["card"]
    assert data["objectiveMap"]["version"] == "2024-04-15"
    # Breakdown free: answer everything wrong-ish (index 0) and score.
    answers = {q["id"]: 0 for q in questions}
    r = client.post("/api/content/cissp-diagnostic/score", json={"answers": answers}, cookies=cookies)
    assert r.status_code == 200
    result = r.json()
    assert result["total"] == 62 and result["reviewEntitled"] is False
    assert len(result["rankedDomains"]) == 8
    assert sum(d["total"] for d in result["rankedDomains"]) == 62
    assert result["missed"] == [] and result["missedCount"] == 62 - result["correct"]
    # Free breakdown is domain-level only (paywall oracle fix): no
    # per-objective pass/fail, study plan carries no objective ids.
    assert result["weakObjectives"] == [] and result["breakdownLevel"] == "domain"
    assert result["studyPlan"] and all(step["objectives"] == [] for step in result["studyPlan"])
    # Subscriber: same questions, review included with answers/explanations.
    cookies, _ = _subscriber()
    r = client.get("/api/content/cissp-diagnostic", cookies=cookies)
    assert r.status_code == 200 and r.json()["reviewEntitled"] is True
    r = client.post("/api/content/cissp-diagnostic/score", json={"answers": answers}, cookies=cookies)
    assert r.status_code == 200
    result = r.json()
    assert result["reviewEntitled"] is True
    assert result["breakdownLevel"] == "objective" and result["weakObjectives"]
    assert len(result["missed"]) == result["missedCount"] > 0
    for q in result["missed"]:
        assert q["options"][q["correct"]] == q["card"]["a"]
        assert q["card"]["x"] and len(q["optionRationales"]) == 4
    # Perfect score via server truth: no missed, no weak objectives.
    truth = {q["id"]: q["correctIndex"] for q in
             content_mod.load_data()["cisspPhase2"]["diagnosticQuestions"]}
    r = client.post("/api/content/cissp-diagnostic/score", json={"answers": truth}, cookies=cookies)
    assert r.json()["pct"] == 100 and r.json()["missed"] == [] and r.json()["studyPlan"] == []


def test_cissp_diagnostic_fr_es_overlay_served_and_scored():
    phase2 = content_mod.load_data()["cisspPhase2"]
    truth = {q["id"]: q["correctIndex"] for q in phase2["diagnosticQuestions"]}
    cookies, _ = _signed_in()
    for lang in ("fr", "es"):
        overlay = phase2["diagnosticI18n"][lang]
        assert len(overlay) == 62
        r = client.get(f"/api/content/cissp-diagnostic?lang={lang}", cookies=cookies)
        assert r.status_code == 200
        data = r.json()
        assert data["lang"] == lang and len(data["questions"]) == 62
        for q in data["questions"]:
            # Translated stem/options from the overlay, same UUID/order,
            # answers still withheld from a free account.
            assert q["language"] == lang and q["translationsPending"] == []
            assert q["card"]["q"] == overlay[q["id"]]["stem"]
            assert q["options"] == [o["text"] for o in overlay[q["id"]]["options"]]
            assert "correct" not in q and "takeaway" not in q
            assert "optionRationales" not in q
            assert "a" not in q["card"] and "x" not in q["card"]
        # Scoring is language-neutral: same answers, same score as English.
        answers = {qid: 0 for qid in truth}
        r = client.post(f"/api/content/cissp-diagnostic/score?lang={lang}",
                        json={"answers": answers}, cookies=cookies)
        assert r.status_code == 200
        result = r.json()
        assert result["lang"] == lang and result["missed"] == []
        en = client.post("/api/content/cissp-diagnostic/score",
                         json={"answers": answers}, cookies=cookies).json()
        assert result["correct"] == en["correct"]
        assert result["rankedDomains"] == en["rankedDomains"]
    # Unknown language serves English and says so.
    r = client.get("/api/content/cissp-diagnostic?lang=de", cookies=cookies)
    assert r.status_code == 200 and r.json()["lang"] == "en"
    # Subscriber missed review is translated, correct index unchanged.
    cookies, _ = _subscriber()
    answers = {qid: (idx + 1) % 4 for qid, idx in truth.items()}
    for lang in ("fr", "es"):
        overlay = phase2["diagnosticI18n"][lang]
        r = client.post(f"/api/content/cissp-diagnostic/score?lang={lang}",
                        json={"answers": answers}, cookies=cookies)
        assert r.status_code == 200
        result = r.json()
        assert result["lang"] == lang and result["correct"] == 0
        assert len(result["missed"]) == 62
        for q in result["missed"]:
            assert q["language"] == lang
            assert q["correct"] == truth[q["id"]]
            assert q["card"]["q"] == overlay[q["id"]]["stem"]
            assert q["options"] == [o["text"] for o in overlay[q["id"]]["options"]]
            assert q["card"]["a"] == q["options"][q["correct"]]
            assert q["takeaway"] == overlay[q["id"]]["takeaway"]
            assert q["optionRationales"] == [o["rationale"]
                                             for o in overlay[q["id"]]["options"]]
            lengths = [len(o) for o in q["options"]]
            assert min(lengths) >= 0.8 * max(lengths)


def test_cissp_exam_is_100_percent_cissp_material_domain_weighted():
    import random as _random

    data = content_mod.load_data()
    for seed in range(5):
        exam = content_mod.build_exam(data, "cissp", rng=_random.Random(seed))
        assert len(exam["questions"]) == 100
        assert exam["quotas"] == {1: 16, 2: 10, 3: 13, 4: 13, 5: 13, 6: 12, 7: 13, 8: 10}
        judgment = [q for q in exam["questions"] if q.get("judgment")]
        assert len(judgment) == 16
        assert sorted(q["domain"] for q in judgment) == [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8]
        for q in judgment:
            assert len(q["options"]) == 4
            assert len(q["optionRationales"]) == 4
            assert q["objectiveId"].startswith(f"{q['domain']}.")
            assert q["outlineVersion"] == "2024-04-15"
            assert q["relevanceTier"] == "core"
            assert q["translationsPending"] == []
            assert q["language"] == "en"
            assert q["options"][q["correct"]] == q["card"]["a"]
        # Varied correct positions survive (authored order preserved).
        assert len({q["correct"] for q in judgment}) >= 3
        # Audit B-013: 100% CISSP material. Every question is core,
        # every card is CISSP-track, each domain fills exactly its
        # ISC2-weighted quota (16/10/13/13/13/12/13/10, outline
        # effective 15 April 2024 — not the 2027 weights), and every
        # question carries an explanation and a usable answer key.
        assert exam["shortfalls"] == []
        assert exam["composition"] == {
            "core": 100, "supplementary": 0, "judgment": 16, "cards": 84,
            "perDomain": exam["quotas"], "outlineVersion": "2024-04-15",
        }
        for domain, quota in exam["quotas"].items():
            in_domain = [q for q in exam["questions"] if q["domain"] == domain]
            assert len(in_domain) == quota, (domain, len(in_domain), quota)
            assert all(q.get("relevanceTier") == "core" for q in in_domain)
        for q in exam["questions"]:
            assert q["card"]["trackId"] == "cissp", q
            assert len(q["options"]) == 4 and len(set(q["options"])) == 4
            assert q["options"][q["correct"]] == q["card"]["a"]
            assert q["card"]["q"] and q["card"]["x"]  # stem + explanation
        # No duplicate questions.
        assert len({q["id"] for q in exam["questions"]}) == 100


def test_cissp_core_pool_is_sufficient_per_domain():
    # The 100%-core exam must be fillable from CISSP material alone in
    # every domain, with headroom for seen-question rotation: core cards
    # per domain at least twice the card quota (quota minus the 2
    # judgment questions), judgment pool at least twice the served 2.
    data = content_mod.load_data()
    weights = {d["id"]: d["weight"] for d in data["domains"]["cissp"]}
    assert weights == {1: 16, 2: 10, 3: 13, 4: 13, 5: 13, 6: 12, 7: 13, 8: 10}
    assert data["cisspPhase2"]["relevance"]["coreFloorFraction"] == 1
    decks = content_mod._deck_index(data)
    core_by_domain = {}
    for card in content_mod._cert_pool_cards(data, "cissp"):
        assert card["trackId"] == "cissp"
        domain = (decks[card["deckId"]].get("cissp") or [None])[0]
        core_by_domain.setdefault(domain, []).append(card)
        assert card["q"] and card["a"] and card["x"]
        assert len({w for w in card.get("wrong") or [] if w != card["a"]}) >= 3
    quotas = content_mod.domain_quotas(data["domains"]["cissp"], 100)
    judgment_by_domain = {}
    for q in data["cisspPhase2"]["judgmentQuestions"]:
        judgment_by_domain.setdefault(q["domain"], []).append(q)
    for domain, quota in quotas.items():
        card_quota = quota - content_mod.JUDGMENT_PER_DOMAIN
        assert len(core_by_domain[domain]) >= 2 * card_quota, (
            domain, len(core_by_domain[domain]), card_quota)
        assert len(judgment_by_domain[domain]) >= 2 * content_mod.JUDGMENT_PER_DOMAIN


def test_cissp_exam_shortfall_never_pads_with_non_cissp_cards():
    # If core supply in a domain ever fell short, the exam serves short
    # and names the domain — it must not backfill with other tracks'
    # cards (or wrong-domain core cards, which would falsify the
    # per-domain report).
    import copy as _copy
    import random as _random

    data = _copy.deepcopy(content_mod.load_data())
    kept = 0
    for track in data["tracks"]:
        for tier in track["tiers"]:
            for deck in tier["decks"]:
                if deck["trackId"] == "cissp" and (deck.get("cissp") or [None])[0] == 2:
                    # Keep 3 D2 core cards in total; the D2 card quota is 8.
                    deck["cards"] = deck["cards"][: max(0, 3 - kept)]
                    kept += len(deck["cards"])
    exam = content_mod.build_exam(data, "cissp", rng=_random.Random(0))
    assert exam["shortfalls"] == [2]
    assert len(exam["questions"]) == 95  # 100 - 5 missing D2 cards
    assert exam["composition"]["supplementary"] == 0
    assert exam["composition"]["perDomain"][2] == 5  # 3 cards + 2 judgment
    assert all(q["card"]["trackId"] == "cissp" for q in exam["questions"])


def test_cissp_exam_fr_es_serve_translated_core_pool():
    # Audit B-013/B-019: the CISSP pool is now the core pool only, and
    # every core card + judgment question is translated fr/es, so a fr/es
    # request serves a real fr/es exam (100% core, explanations included)
    # instead of the old English exam padded with untranslated
    # supplementary cards. The English notice keys off `lang`, so it
    # correctly stays down; a missing overlay flips back to honest "en"
    # (tests below).
    cookies, _ = _subscriber()
    for lang in ("fr", "es"):
        r = client.get(f"/api/content/exam/cissp?lang={lang}", cookies=cookies)
        assert r.status_code == 200
        data = r.json()
        assert data["lang"] == lang
        assert len(data["questions"]) == 100
        assert data["composition"]["core"] == 100
        assert data["composition"]["supplementary"] == 0
        assert len([q for q in data["questions"] if q.get("judgment")]) == 16
        for q in data["questions"]:
            assert q["card"]["trackId"] == "cissp"
            assert q["card"]["q"] and q["card"]["a"] and q["card"]["x"]
            assert q["options"][q["correct"]] == q["card"]["a"]
        lang_body = client.get(
            f"/api/content/exam/cissp/lang?lang={lang}", cookies=cookies).json()
        assert lang_body["lang"] == lang


def test_cissp_exam_stays_english_if_a_core_card_translation_is_missing(monkeypatch):
    # All-or-nothing honesty: one missing/incomplete core-card overlay
    # keeps the whole CISSP exam English (labelled "en", notice up)
    # rather than mixing English cards into a fr/es exam.
    import copy as _copy

    data = content_mod.load_data()
    cards_i18n = _copy.deepcopy(data["cardsI18n"])
    core_id = content_mod._cert_pool_cards(data, "cissp")[0]["id"]
    del cards_i18n["fr"][core_id]
    cards_i18n["es"][core_id] = {**cards_i18n["es"][core_id], "x": ""}
    monkeypatch.setattr(content_mod, "_data", {**data, "cardsI18n": cards_i18n})
    cookies, _ = _subscriber()
    for lang in ("fr", "es"):
        body = client.get(f"/api/content/exam/cissp?lang={lang}", cookies=cookies).json()
        assert body["lang"] == "en"
        assert body["composition"]["core"] == 100


def test_cissp_judgment_translations_complete_in_dataset():
    data = content_mod.load_data()
    phase2 = data["cisspPhase2"]
    questions = phase2["judgmentQuestions"]
    assert len(questions) == 64
    for lang in ("fr", "es"):
        overlay = phase2["judgmentI18n"][lang]
        assert set(overlay) == {q["id"] for q in questions}
        for q in questions:
            t = overlay[q["id"]]
            assert t["stem"] and t["stem"] != q["stem"]
            assert t["takeaway"]
            assert len(t["options"]) == 4
            assert all(o["text"] and o["rationale"] for o in t["options"])
            lengths = [len(o["text"]) for o in t["options"]]
            assert min(lengths) >= 0.8 * max(lengths)


def test_answer_length_ranks_uniform_diagnostic_and_judgment():
    # Audit 2026-12-21 B-011/B-012: the old "correct is never the longest"
    # rule made the correct option the shortest in 85% of diagnostic and
    # 52% of judgment items. Assert the full length-rank distribution
    # instead: each rank (longest..shortest) 20-30% per set/language, so
    # a length-only strategy scores ~25% (chance).
    phase2 = content_mod.load_data()["cisspPhase2"]
    for label, questions, i18n in (
        ("judgment", phase2["judgmentQuestions"], phase2["judgmentI18n"]),
        ("diagnostic", phase2["diagnosticQuestions"], phase2["diagnosticI18n"]),
    ):
        for lang in ("en", "fr", "es"):
            counts = [0, 0, 0, 0]
            for q in questions:
                opts = q["options"] if lang == "en" else i18n[lang][q["id"]]["options"]
                lengths = [len(o["text"]) for o in opts]
                rank = sum(1 for i, n in enumerate(lengths)
                           if i != q["correctIndex"] and n > lengths[q["correctIndex"]])
                counts[rank] += 1
            for rank, n in enumerate(counts):
                share = n / len(questions)
                assert 0.2 <= share <= 0.3, f"{label} {lang} rank {rank + 1}: {share:.1%}"


def _cissp_pool_overlay(data, lang):
    pool = content_mod._cert_pool_cards(data, "cissp")
    return {
        c["id"]: {
            "q": f"{lang}-Q {c['id']}",
            "a": f"{lang}-A {c['id']}",
            "x": f"{lang}-X {c['id']}",
            "wrong": [f"{lang}-W{i} {c['id']}" for i in range(len(c["wrong"]))],
        }
        for c in pool
    }


def test_cissp_exam_serves_translated_judgment_when_pool_complete(monkeypatch):
    # The real core pool is fully translated (test above), so this now
    # proves the flip against synthetic card overlays as well: judgment
    # questions serve their real fr/es overlays, same UUIDs/order/correct
    # index.
    data = content_mod.load_data()
    fake = {
        **data,
        "cardsI18n": {
            "fr": _cissp_pool_overlay(data, "FR"),
            "es": _cissp_pool_overlay(data, "ES"),
        },
    }
    monkeypatch.setattr(content_mod, "_data", fake)
    by_id = {q["id"]: q for q in data["cisspPhase2"]["judgmentQuestions"]}
    cookies, _ = _subscriber()
    for lang in ("fr", "es"):
        r = client.get(f"/api/content/exam/cissp?lang={lang}", cookies=cookies)
        assert r.status_code == 200
        body = r.json()
        assert body["lang"] == lang
        assert len(body["questions"]) == 100
        judgment = [q for q in body["questions"] if q.get("judgment")]
        assert len(judgment) == 16
        assert sorted(q["domain"] for q in judgment) == [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8]
        for q in judgment:
            overlay = data["cisspPhase2"]["judgmentI18n"][lang][q["id"]]
            assert q["language"] == lang
            assert q["translationsPending"] == []
            assert q["card"]["q"] == overlay["stem"]
            assert q["options"] == [o["text"] for o in overlay["options"]]
            assert q["optionRationales"] == [o["rationale"] for o in overlay["options"]]
            assert q["takeaway"] == overlay["takeaway"]
            assert q["card"]["x"] == overlay["takeaway"]
            assert q["correct"] == by_id[q["id"]]["correctIndex"]
            assert q["options"][q["correct"]] == q["card"]["a"]


def test_cissp_exam_stays_english_if_a_judgment_translation_is_missing(monkeypatch):
    # All-or-nothing: even with a complete card pool, one missing judgment
    # overlay keeps the whole CISSP exam English rather than dropping the
    # judgment questions or mixing languages.
    import copy as _copy

    data = content_mod.load_data()
    phase2 = _copy.deepcopy(data["cisspPhase2"])
    phase2["judgmentI18n"]["fr"].pop(next(iter(phase2["judgmentI18n"]["fr"])))
    fake = {
        **data,
        "cardsI18n": {"fr": _cissp_pool_overlay(data, "FR"), "es": {}},
        "cisspPhase2": phase2,
    }
    monkeypatch.setattr(content_mod, "_data", fake)
    cookies, _ = _subscriber()
    body = client.get("/api/content/exam/cissp?lang=fr", cookies=cookies).json()
    assert body["lang"] == "en"
    judgment = [q for q in body["questions"] if q.get("judgment")]
    assert len(judgment) == 16
    assert all(q["language"] == "en" for q in judgment)


def test_cissp_exam_seen_ids_are_deprioritised_not_excluded():
    import random as _random

    data = content_mod.load_data()
    first = content_mod.build_exam(data, "cissp", rng=_random.Random(7))
    seen = {q["id"] for q in first["questions"]}
    second = content_mod.build_exam(data, "cissp", rng=_random.Random(8), seen_ids=seen)
    assert len(second["questions"]) == 100
    assert second["quotas"] == first["quotas"]
    # Unseen card supply is ample in every domain/tier, so no card
    # recycles. Judgment pools now hold 6+ per domain (8 in D2/D5/D6,
    # 6 in D1/D3/D4/D7/D8) against 2 served per exam, so deprioritisation
    # rotates every domain to unseen judgment questions too.
    repeated = seen & {q["id"] for q in second["questions"]}
    assert repeated == set()
    assert len(repeated) == 0
    assert sorted(q["domain"] for q in second["questions"] if q.get("judgment")) == [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8]
    # Deprioritised, never excluded: with everything seen the exam still
    # fills every quota with unique questions.
    everything = {c["id"] for c in content_mod._all_cards(data)} | {
        q["id"] for q in data["cisspPhase2"]["judgmentQuestions"]}
    third = content_mod.build_exam(data, "cissp", rng=_random.Random(9), seen_ids=everything)
    assert len(third["questions"]) == 100
    assert len({q["id"] for q in third["questions"]}) == 100


def test_seen_question_ids_reads_progress_state_defensively():
    state = {
        "exam": {"questions": [{"id": "a"}, {"id": "b"}, {"nope": 1}, "junk"]},
        "exams": [{"questionIds": ["c", "d"]}, {"questionIds": "junk"}, "junk"],
        "secplusExam": {"questions": [{"id": "s1"}]},
        "certExams": {"aws-saa": {"questions": [{"id": "w1"}]}},
        "aws-saaExams": [{"questionIds": ["w2"]}],
    }
    assert content_mod._seen_question_ids(state, "cissp") == {"a", "b", "c", "d"}
    assert content_mod._seen_question_ids(state, "secplus") == {"s1"}
    assert content_mod._seen_question_ids(state, "aws-saa") == {"w1", "w2"}
    assert content_mod._seen_question_ids(None, "cissp") == set()
    assert content_mod._seen_question_ids({"exam": "junk"}, "cissp") == set()


def test_exam_endpoint_deprioritises_prior_exam_from_progress():
    cookies, uid = _subscriber()
    first = client.get("/api/content/exam/cissp", cookies=cookies).json()
    seen = {q["id"] for q in first["questions"]}
    with db.SessionLocal() as s:
        s.add(Progress(user_id=uid, state={
            "exam": {"questions": [{"id": qid} for qid in seen]},
            "exams": [{"id": "exam-1", "questionIds": sorted(seen)}],
        }, version=1))
        s.commit()
    second = client.get("/api/content/exam/cissp", cookies=cookies).json()
    assert len(second["questions"]) == 100
    # Nothing recycles: card supply is ample and judgment pools hold 6+
    # per domain against 2 served, so unseen questions fill every quota.
    repeated = seen & {q["id"] for q in second["questions"]}
    assert repeated == set()
    assert len(repeated) == 0


# ---------- Security+ hands-on tasks ----------


def test_exam_tasks_only_for_pages_that_ask():
    cookies, _ = _subscriber()
    r = client.get("/api/content/exam/secplus", cookies=cookies)
    assert not any("task" in q for q in r.json()["questions"])
    r = client.get("/api/content/exam/cissp?tasks=1", cookies=cookies)
    assert not any("task" in q for q in r.json()["questions"])


def test_exam_tasks_open_the_exam_and_keep_the_domain_weights():
    data = content_mod.load_data()
    by_id = {t["id"]: t for t in data["secplusTasks"]}
    cookies, _ = _subscriber()
    for lang in ("en", "fr", "es"):
        body = client.get(f"/api/content/exam/secplus?tasks=1&lang={lang}", cookies=cookies).json()
        questions = body["questions"]
        assert len(questions) == 90 and body["shortfalls"] == []
        for d, quota in body["quotas"].items():
            assert sum(q["domain"] == int(d) for q in questions) == quota
        tasks = questions[:content_mod.EXAM_TASKS]
        assert all("task" in q for q in tasks) and not any("task" in q for q in questions[content_mod.EXAM_TASKS:])
        assert len({q["domain"] for q in tasks}) == len(tasks)
        for q in tasks:
            source = by_id[q["id"]]
            text = source[lang]
            assert q["card"]["q"] == text["prompt"]
            # Shuffled options still point at the authored answer.
            for i, row in enumerate(q["task"]["rows"]):
                choices = text["choices"] if isinstance(text["choices"][0], str) else text["choices"][i]
                assert sorted(row["options"]) == sorted(choices)
                assert row["options"][q["correct"][i]] == choices[source["answers"][i]]


def test_exam_prefers_unseen_tasks():
    data = content_mod.load_data()
    seen = {t["id"] for t in data["secplusTasks"][:4]}
    exam = content_mod.build_exam(data, "secplus", tasks=True, seen_ids=seen)
    assert not seen & {q["id"] for q in exam["questions"]}


# ---------- Security+ SY0-801 ----------


def test_secplus_801_has_its_own_weights_topics_and_domains():
    data = content_mod.load_data()
    decks, moved = data["secplus801"]["decks"], data["secplus801"]["questions"]
    new = {c["id"] for c in content_mod._all_cards(data) if c["deckId"] in decks}
    old_pool = {c["id"] for c in content_mod._cert_pool_cards(data, "secplus")}
    pool = {c["id"] for c in content_mod._cert_pool_cards(data, "secplus-801")}
    dropped = {i for i, d in moved.items() if d is None}
    assert dropped and new and pool == (old_pool | new) - dropped
    assert not new & old_pool, "SY0-701 stays as it was"
    cookies, _ = _subscriber()
    for lang in ("en", "fr", "es"):
        body = client.get(f"/api/content/exam/secplus-801?tasks=1&lang={lang}", cookies=cookies).json()
        questions = body["questions"]
        assert (body["lang"], len(questions), body["shortfalls"]) == (lang, 90, [])
        assert body["quotas"] == {"1": 14, "2": 22, "3": 17, "4": 24, "5": 13}
        assert sum("task" in q for q in questions) == content_mod.EXAM_TASKS
        assert sum(q["id"] in new for q in questions) >= 18, "every exam covers the new topics"
        for d, quota in body["quotas"].items():
            assert sum(q["domain"] == int(d) for q in questions) == quota
        for q in questions:
            assert q["domain"] == moved.get(q["id"], q["domain"])
    assert content_mod._seen_question_ids({"secplusExam": {"questions": [{"id": "s1"}]}}, "secplus-801") == {"s1"}
