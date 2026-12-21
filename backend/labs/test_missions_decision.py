"""Tests for CISSP Phase 2 decision-board missions (lab-optional).

Access After the Transfer (Domain 5) and Restore Before You Sign Off
(Domain 6): no lab session, evidence-gated decisions, same report flow,
score totals 100 and 80 XP on first completion only — parity with the lab
missions. Broken Shield / Packet Flood behaviour is covered by
test_missions.py / test_missions_flood.py and must keep passing.
"""
import os
import sys
from pathlib import Path
from unittest import mock

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient
import db
import main
import missions as missions_api
from auth.sessions import COOKIE_NAME, create_session
from db_models import MissionAttempt, User
from labs import missions as mission_defs
from labs.validators import VALIDATORS

client = TestClient(main.app)

DOC = {
    "summary": "Inherited approvals survived an internal transfer for a week.",
    "root_cause": "The transfer ticket added the new role without removing the old one.",
    "fix": "Removed inherited approvals, owner-approved the new role, reviewed the gap.",
}

CORRECT = {
    "op-access-after-transfer": {
        "inherited-access": "remove-now",
        "new-role": "owner-approve-recertify",
        "gap-approvals": "independent-review",
    },
    "op-restore-before-signoff": {
        "signoff-now": "decline-until-restore",
        "test-method": "isolated-restore",
        "after-test": "honest-gap",
    },
    "op-risk-accepted-in-silence": {
        "who-accepts": "owner-decides",
        "meanwhile": "interim-controls",
        "reporting": "record-it",
    },
    "op-unlabelled-drive": {
        "first-move": "quarantine",
        "classify": "owner-classifies",
        "destroy-or-keep": "preserve-hold",
    },
    "op-shared-key": {
        "replace-key": "rotate-per-env",
        "dev-data": "masked-data",
        "fail-mode": "fail-closed",
    },
    "op-alert-that-waited": {
        "contain": "isolate-preserve",
        "notify": "incident-manager",
        "return-to-service": "rebuild-known-good",
    },
    "op-release-under-pressure": {
        "ship-or-patch": "emergency-patch",
        "gates": "keep-gates",
        "after-launch": "retrospective",
    },
}


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    client.cookies.clear()
    missions_api._check_start_rate.clear()
    missions_api._check_action_rate.clear()
    setup_function._patchers = [
        mock.patch.object(missions_api, "is_subscribed", return_value=True),
    ]
    for p in setup_function._patchers:
        p.start()


def teardown_function():
    for p in getattr(setup_function, "_patchers", []):
        p.stop()
    setup_function._patchers = []


def _user(uid):
    with db.SessionLocal() as s:
        if s.get(User, uid) is None:
            s.add(User(id=uid, display_name=uid, email=f"{uid}@example.com"))
            s.flush()
        raw = create_session(s, uid)
        s.commit()
    return {COOKIE_NAME: raw}


def _start(cookies, mission_id):
    r = client.post(f"/api/missions/{mission_id}/start", cookies=cookies)
    assert r.status_code == 200, r.text
    return r.json()


def _action(cookies, attempt_id, payload):
    return client.post(f"/api/missions/attempts/{attempt_id}/action",
                       json=payload, cookies=cookies)


def _play_through(cookies, mission_id):
    """Start (or resume) and drive a decision mission to completion."""
    started = _start(cookies, mission_id)
    attempt_id = started["attempt"]["id"]
    board = started["mission"]["board"]
    for card in board["evidence"]:
        r = _action(cookies, attempt_id,
                    {"type": "inspect_evidence", "evidence_id": card["id"]})
        assert r.status_code == 200, r.text
    for decision_id, option_id in CORRECT[mission_id].items():
        r = _action(cookies, attempt_id,
                    {"type": "make_decision", "decision_id": decision_id,
                     "option_id": option_id})
        assert r.status_code == 200, r.text
    r = _action(cookies, attempt_id, {"type": "document", **DOC})
    assert r.status_code == 200, r.text
    r = _action(cookies, attempt_id, {"type": "submit_report"})
    assert r.status_code == 200, r.text
    r = client.post(f"/api/missions/attempts/{attempt_id}/complete", cookies=cookies)
    assert r.status_code == 200, r.text
    return attempt_id, r.json()


def test_decision_mission_definitions_are_lab_optional_and_translated():
    for mission_id, domain in (("op-risk-accepted-in-silence", 1),
                               ("op-unlabelled-drive", 2),
                               ("op-shared-key", 3),
                               ("op-access-after-transfer", 5),
                               ("op-restore-before-signoff", 6),
                               ("op-alert-that-waited", 7),
                               ("op-release-under-pressure", 8)):
        definition = mission_defs.get_mission(mission_id)
        assert definition is not None
        assert definition.shape == "decision-board"
        assert definition.lab_id is None
        assert definition.cissp_domain == domain
        assert definition.language == "en"
        assert definition.public_dict()["translations_pending"] == []
        assert definition.xp == 80
        assert [o.id for o in definition.all_objectives()] == [
            "evidence", "decisions", "document", "report"]
        for obj in definition.all_objectives():
            assert obj.validator in VALIDATORS
        public = definition.public_dict()
        # Board is served; correct answers and validator internals are not.
        assert public["board"]["evidence"] and public["board"]["decisions"]
        assert "answers" not in str(public)
        assert "validator" not in str(public)


def test_decision_board_validators():
    findings = mission_defs.initial_findings()
    passed, _m, _e = VALIDATORS["evidence_inspected"](
        {"evidence": ["a", "b"]}, findings)
    assert not passed
    findings["evidence_inspected"] = ["a", "b"]
    passed, _m, _e = VALIDATORS["evidence_inspected"](
        {"evidence": ["a", "b"]}, findings)
    assert passed
    passed, msg, _e = VALIDATORS["decision_board_correct"](
        {"answers": {"d1": "x", "d2": "y"}}, findings)
    assert not passed and "0 of 2" in msg
    findings["decisions"] = {"d1": "x", "d2": "z"}
    passed, msg, _e = VALIDATORS["decision_board_correct"](
        {"answers": {"d1": "x", "d2": "y"}}, findings)
    assert not passed and "1 of 2" in msg
    findings["decisions"] = {"d1": "x", "d2": "y"}
    passed, _m, _e = VALIDATORS["decision_board_correct"](
        {"answers": {"d1": "x", "d2": "y"}}, findings)
    assert passed


def test_start_has_no_lab_session_and_resumes():
    cookies = _user("dec1")
    started = _start(cookies, "op-access-after-transfer")
    assert started["session"] is None
    assert started["attempt"]["lab_session_id"] is None
    assert started["mission"]["shape"] == "decision-board"
    assert len(started["objectives"]) == 4
    with db.SessionLocal() as s:
        row = s.get(MissionAttempt, started["attempt"]["id"])
        assert row.lab_session_id is None
    resumed = _start(cookies, "op-access-after-transfer")
    assert resumed.get("resumed") is True
    assert resumed["attempt"]["id"] == started["attempt"]["id"]


def test_decisions_gated_on_evidence_and_wrong_decision_is_stored_not_error():
    cookies = _user("dec2")
    started = _start(cookies, "op-restore-before-signoff")
    attempt_id = started["attempt"]["id"]
    # Decision before evidence: gated, with the missing list.
    r = _action(cookies, attempt_id,
                {"type": "make_decision", "decision_id": "signoff-now",
                 "option_id": "decline-until-restore"})
    assert r.status_code == 400
    assert len(r.json()["missing_evidence"]) == 4
    # Unknown evidence / decision / option are 400s.
    assert _action(cookies, attempt_id,
                   {"type": "inspect_evidence", "evidence_id": "nope"}).status_code == 400
    for card in started["mission"]["board"]["evidence"]:
        _action(cookies, attempt_id,
                {"type": "inspect_evidence", "evidence_id": card["id"]})
    assert _action(cookies, attempt_id,
                   {"type": "make_decision", "decision_id": "nope",
                    "option_id": "x"}).status_code == 400
    assert _action(cookies, attempt_id,
                   {"type": "make_decision", "decision_id": "signoff-now",
                    "option_id": "nope"}).status_code == 400
    # Wrong decision: stored, objective open, count-only feedback.
    r = _action(cookies, attempt_id,
                {"type": "make_decision", "decision_id": "signoff-now",
                 "option_id": "sign-green"})
    assert r.status_code == 200, r.text
    objectives = {o["id"]: o for o in r.json()["objectives"]}
    assert objectives["evidence"]["passed"] is True
    assert objectives["decisions"]["passed"] is False
    assert "0 of 3" in objectives["decisions"]["message"]
    # Lab actions do not belong on a decision board.
    assert _action(cookies, attempt_id,
                   {"type": "inspect_device", "device": "R1"}).status_code == 400
    assert _action(cookies, attempt_id,
                   {"type": "inspect_firewall"}).status_code == 400


def test_complete_score_xp_parity_and_replay_pays_zero():
    cookies = _user("dec3")
    _attempt_id, result = _play_through(cookies, "op-access-after-transfer")
    assert result["score"] == 100
    assert result["xp_awarded"] == 80
    assert all(o["passed"] for o in result["objectives"])
    # Replay: a fresh attempt completes for 0 XP (first completion only).
    _attempt_id2, replay = _play_through(cookies, "op-access-after-transfer")
    assert replay["score"] == 100
    assert replay["xp_awarded"] == 0


def test_restore_mission_completes_end_to_end():
    cookies = _user("dec4")
    _attempt_id, result = _play_through(cookies, "op-restore-before-signoff")
    assert result["score"] == 100
    assert result["xp_awarded"] == 80


def test_report_and_complete_gated_on_objectives():
    cookies = _user("dec5")
    started = _start(cookies, "op-access-after-transfer")
    attempt_id = started["attempt"]["id"]
    _action(cookies, attempt_id, {"type": "document", **DOC})
    r = _action(cookies, attempt_id, {"type": "submit_report"})
    assert r.status_code == 400
    assert set(r.json()["missing"]) == {"evidence", "decisions"}
    r = client.post(f"/api/missions/attempts/{attempt_id}/complete", cookies=cookies)
    assert r.status_code == 400
    assert "evidence" in r.json()["missing"]


def test_decision_missions_are_premium_only():
    for p in setup_function._patchers:
        p.stop()
    setup_function._patchers = []
    anon = TestClient(main.app)
    assert anon.post("/api/missions/op-access-after-transfer/start").status_code == 401
    cookies = _user("dec6")  # signed in, not subscribed
    r = client.post("/api/missions/op-access-after-transfer/start", cookies=cookies)
    assert r.status_code == 402
    r = client.get("/api/missions/op-restore-before-signoff", cookies=cookies)
    assert r.status_code == 402


def test_catalogue_lists_all_nine_missions_with_shapes():
    cookies = _user("dec7")
    r = client.get("/api/missions/definitions", cookies=cookies)
    assert r.status_code == 200
    by_id = {m["id"]: m for m in r.json()["missions"]}
    assert set(by_id) == {"op-broken-shield", "op-packet-flood",
                          "op-access-after-transfer", "op-restore-before-signoff",
                          "op-risk-accepted-in-silence", "op-unlabelled-drive",
                          "op-shared-key", "op-alert-that-waited",
                          "op-release-under-pressure"}
    # Audit 2026-12-21 C-101: missions now cover every CISSP domain.
    assert {m["cissp_domain"] for m in by_id.values()} == set(range(1, 9))
    assert by_id["op-broken-shield"]["shape"] == "lab-soc"
    assert by_id["op-packet-flood"]["shape"] == "lab-terminal"
    assert by_id["op-access-after-transfer"]["shape"] == "decision-board"
    assert by_id["op-access-after-transfer"]["lab_id"] is None
    assert by_id["op-restore-before-signoff"]["translations_pending"] == []
    # FR/ES overlay serves the whole mission body, not English with a note.
    for lang, title in (("fr", "Accès après la mutation"),
                        ("es", "Acceso después del traslado")):
        r = client.get(f"/api/missions/op-access-after-transfer?lang={lang}",
                       cookies=cookies)
        assert r.status_code == 200
        body = r.json()
        assert body["language"] == lang
        assert body["title"] == title
        assert body["translations_pending"] == []
        assert "Maya" in body["board"]["evidence"][0]["body"]
        assert "transfer ticket" not in str(body).lower()
        assert body["objectives"][0]["label"] != "Inspect every evidence card"


def test_audit5_missions_complete_end_to_end():
    """Domains 1, 2, 3, 7, 8 (audit item 5): gated decisions, wrong
    answers give count-only feedback, completion pays 80 XP once."""
    for i, mission_id in enumerate((
            "op-risk-accepted-in-silence", "op-unlabelled-drive",
            "op-shared-key", "op-alert-that-waited",
            "op-release-under-pressure")):
        cookies = _user(f"audit5-{i}")
        # Wrong first decision: stored, count-only feedback, not passed.
        started = _start(cookies, mission_id)
        attempt_id = started["attempt"]["id"]
        board = started["mission"]["board"]
        assert len(board["evidence"]) == 4
        assert len(board["decisions"]) == 3
        for card in board["evidence"]:
            _action(cookies, attempt_id,
                    {"type": "inspect_evidence", "evidence_id": card["id"]})
        first = board["decisions"][0]
        wrong = next(o["id"] for o in first["options"]
                     if o["id"] != CORRECT[mission_id][first["id"]])
        r = _action(cookies, attempt_id,
                    {"type": "make_decision", "decision_id": first["id"],
                     "option_id": wrong})
        assert r.status_code == 200, r.text
        objectives = {o["id"]: o for o in r.json()["objectives"]}
        assert objectives["decisions"]["passed"] is False
        assert "0 of 3" in objectives["decisions"]["message"]
        # Correct playthrough on the same attempt completes for 80 XP.
        _attempt_id, result = _play_through(cookies, mission_id)
        assert result["score"] == 100
        assert result["xp_awarded"] == 80
        assert all(o["passed"] for o in result["objectives"])
        # FR/ES serve the whole mission, nothing pending.
        for lang in ("fr", "es"):
            r = client.get(f"/api/missions/{mission_id}?lang={lang}",
                           cookies=cookies)
            assert r.status_code == 200
            body = r.json()
            assert body["language"] == lang
            assert body["translations_pending"] == []
            assert body["title"] != started["mission"]["title"]
