"""Paywall leak fixes (Dec 28 audit): lesson-video URLs, legacy-library
details/answers, lab-definition hints, diagnostic oracle, cache headers.

The core content gate already existed; these tests prove the remaining
surfaces no longer hand premium material to anonymous/free callers:
  - GET /content/lesson/{id}/video   free open, premium 401/402/200
  - GET /content/library-module/{id} premium 401/402/200
  - GET /labs/definitions            premium labs stripped for
                                     non-subscribers, full for
                                     subscribers + free labs
  - POST /content/cissp-diagnostic/score
                                     free = domain-level only + daily cap
  - premium content responses are Cache-Control: no-store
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
from db_models import Subscription  # noqa: E402
from labs.api import FREE_LAB_IDS  # noqa: E402

client = TestClient(main.app)


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    content_mod._hits.clear()
    content_mod._diagnostic_score_hits.clear()


def _signed_in(sub="u1", email="u1@example.com"):
    with db.SessionLocal() as s:
        user = upsert_identity(s, OAuthIdentity("google", sub, email, True, "U"))
        raw = create_session(s, user.id)
        s.commit()
        uid = user.id
    return {COOKIE_NAME: raw}, uid


def _subscriber():
    cookies, uid = _signed_in()
    with db.SessionLocal() as s:
        s.merge(Subscription(
            user_id=uid, stripe_customer_id="cus_test_1",
            stripe_subscription_id="sub_test_1", status="active",
            current_period_end=None,
        ))
        s.commit()
    return cookies, uid


# ---------- lesson videos ----------

def test_video_map_covers_173_lessons_x3_languages():
    videos = content_mod.load_videos()
    assert len(videos) == 173
    assert sum(len(v) for v in videos.values()) == 519
    assert all(set(v) == {"en", "fr", "es"} for v in videos.values())


def test_free_lesson_video_is_open_anonymous():
    # net-osi is a free lesson; its video is part of the free tier.
    r = client.get("/api/content/lesson/net-osi/video")
    assert r.status_code == 200
    data = r.json()
    assert data["lessonId"] == "net-osi" and data["lang"] == "en"
    assert data["url"].endswith("net-osi-verbatim-16x9-faststart.mp4")
    assert data["nomusicUrl"].endswith("net-osi-verbatim-16x9-faststart-nomusic.mp4")
    assert data["poster"] == "/net-osi-video-poster.jpg"
    assert r.headers["cache-control"] == "no-store"
    # fr/es served in-language for the free lesson too.
    r = client.get("/api/content/lesson/net-osi/video?lang=fr")
    assert r.status_code == 200 and r.json()["lang"] == "fr"
    assert "-fr-" in r.json()["url"]


def test_premium_lesson_video_401_402_200():
    # sec-malware is premium: no URL for anonymous or free accounts.
    r = client.get("/api/content/lesson/sec-malware/video")
    assert r.status_code == 401 and "r2.dev" not in r.text
    cookies, _ = _signed_in()
    r = client.get("/api/content/lesson/sec-malware/video", cookies=cookies)
    assert r.status_code == 402 and "r2.dev" not in r.text
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/sec-malware/video?lang=es", cookies=cookies)
    assert r.status_code == 200
    data = r.json()
    assert data["lang"] == "es" and "sec-malware-es-" in data["url"]
    assert data["nomusicUrl"].endswith("-nomusic.mp4")
    assert data["poster"] == "/sec-malware-es-video-poster.jpg"


def test_unknown_lesson_video_404():
    assert client.get("/api/content/lesson/no-such-lesson/video").status_code == 404


def test_video_url_presigned_when_r2_env_configured(monkeypatch):
    monkeypatch.setenv("R2_ACCOUNT_ID", "acct123")
    monkeypatch.setenv("R2_ACCESS_KEY_ID", "AKIDEXAMPLE")
    monkeypatch.setenv("R2_SECRET_ACCESS_KEY", "test-secret")
    monkeypatch.setenv("R2_BUCKET", "road2cissp-videos")
    cookies, _ = _subscriber()
    r = client.get("/api/content/lesson/sec-malware/video", cookies=cookies)
    assert r.status_code == 200
    url = r.json()["url"]
    assert url.startswith(
        "https://road2cissp-videos.acct123.r2.cloudflarestorage.com/sec-malware-")
    assert "X-Amz-Signature=" in url and "X-Amz-Expires=3600" in url
    assert "r2.dev" not in url


# ---------- legacy library ----------

def test_library_module_premium_401_402_200():
    r = client.get("/api/content/library-module/module-2")
    assert r.status_code == 401
    cookies, _ = _signed_in()
    r = client.get("/api/content/library-module/module-2", cookies=cookies)
    assert r.status_code == 402
    cookies, _ = _subscriber()
    r = client.get("/api/content/library-module/module-2", cookies=cookies)
    assert r.status_code == 200
    data = r.json()
    assert data["moduleId"] == "module-2"
    assert data["concepts"]["m2-1"].startswith("Hardware is anything you can physically touch")
    assert data["quiz"] and all(
        isinstance(q["correct"], int) and q["explanation"] for q in data["quiz"])
    assert r.headers["cache-control"] == "no-store"


def test_library_map_covers_all_modules_and_unknown_404():
    library = content_mod.load_library()
    assert len(library) == 38
    assert sum(len(m["concepts"]) for m in library.values()) == 433
    assert sum(len(m["quiz"]) for m in library.values()) == 366
    assert client.get("/api/content/library-module/nope").status_code == 404


# ---------- lab definitions ----------

def _labs_by_id(cookies=None, lang="en"):
    r = client.get(f"/api/labs/definitions?lang={lang}", cookies=cookies or {})
    assert r.status_code == 200
    return {lab["id"]: lab for lab in r.json()["labs"]}


def test_lab_definitions_stripped_for_anonymous():
    labs = _labs_by_id()
    premium = [lab for lab in labs.values() if lab["id"] not in FREE_LAB_IDS]
    assert premium
    for lab in premium:
        assert lab["free"] is False
        assert lab["description"] == "" and lab["targets"] == []
        if "terminal" in lab:  # prompt stays for catalogue layout; banner goes
            assert lab["terminal"]["banner"] == []
        # Catalogue fields survive for launcher/marketing rendering.
        assert lab["title"] and lab["category"] and lab["difficulty"]
        for objective in lab["objectives"]:
            assert set(objective) == {"id", "label"}
    # Free labs stay full for everyone (the showcase).
    for lab_id in FREE_LAB_IDS:
        lab = labs[lab_id]
        assert lab["free"] is True and lab["description"]
        assert any("validator" in o for o in lab["objectives"])


def test_lab_definitions_stripped_for_free_account_full_for_subscriber():
    cookies, _ = _signed_in()
    labs = _labs_by_id(cookies)
    assert labs["cyber-nmap-001"]["description"] == ""
    cookies, _ = _subscriber()
    labs = _labs_by_id(cookies)
    nmap = labs["cyber-nmap-001"]
    assert nmap["free"] is False and nmap["description"]
    assert any(o.get("hints") for o in nmap["objectives"])
    assert any("validator" in o for o in nmap["objectives"])


def test_lab_definitions_stripped_after_i18n_overlay():
    # A translated description must not ride back in for anonymous callers.
    labs = _labs_by_id(lang="fr")
    for lab in labs.values():
        if lab["id"] not in FREE_LAB_IDS:
            assert lab["description"] == ""
            assert all(set(o) == {"id", "label"} for o in lab["objectives"])


# ---------- diagnostic oracle ----------

def _diagnostic_answers():
    questions = content_mod.load_data()["cisspPhase2"]["diagnosticQuestions"]
    return {q["id"]: 0 for q in questions}


def test_diagnostic_free_breakdown_is_domain_level_only():
    cookies, _ = _signed_in()
    r = client.post("/api/content/cissp-diagnostic/score",
                    json={"answers": _diagnostic_answers()}, cookies=cookies)
    assert r.status_code == 200
    result = r.json()
    assert result["breakdownLevel"] == "domain"
    assert result["weakObjectives"] == []
    assert result["missed"] == [] and result["missedCount"] > 0
    assert len(result["rankedDomains"]) == 8
    # Study plan: at most one routed lesson per domain, no objective ids.
    assert result["studyPlan"]
    assert len({step["domain"] for step in result["studyPlan"]}) == len(result["studyPlan"])
    assert all(step["objectives"] == [] and step["lessonId"]
               for step in result["studyPlan"])
    # No per-objective correctness anywhere in the payload.
    assert "objectiveId" not in r.text


def test_diagnostic_subscriber_breakdown_unchanged():
    cookies, _ = _subscriber()
    r = client.post("/api/content/cissp-diagnostic/score",
                    json={"answers": _diagnostic_answers()}, cookies=cookies)
    assert r.status_code == 200
    result = r.json()
    assert result["breakdownLevel"] == "objective"
    assert result["weakObjectives"]
    assert all(step["objectives"] for step in result["studyPlan"])
    assert len(result["missed"]) == result["missedCount"] > 0


def test_diagnostic_scored_attempts_capped_per_day(monkeypatch):
    monkeypatch.setattr(content_mod, "DIAGNOSTIC_SCORE_DAILY_LIMIT", 3)
    cookies, _ = _signed_in()
    for _ in range(3):
        r = client.post("/api/content/cissp-diagnostic/score",
                        json={"answers": {}}, cookies=cookies)
        assert r.status_code == 200
    r = client.post("/api/content/cissp-diagnostic/score",
                    json={"answers": {}}, cookies=cookies)
    assert r.status_code == 429
    assert int(r.headers["retry-after"]) > 0


# ---------- cache headers ----------

def test_premium_content_responses_are_no_store():
    cookies, _ = _subscriber()
    for path in ("/api/content/deck/sec-threats",
                 "/api/content/lesson/cissp-d3",
                 "/api/content/note/m2-1"):
        r = client.get(path, cookies=cookies)
        assert r.status_code == 200, path
        assert r.headers["cache-control"] == "no-store", path
