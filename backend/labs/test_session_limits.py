"""Bounds on in-memory lab session storage, which matter now that starting a lab needs no account.

No pytest-asyncio in this project, so the async service is driven with asyncio.run (the HTTP tests
in test_labs.py go through TestClient, which runs its own loop).
"""
import asyncio
import sys
from datetime import timedelta
from pathlib import Path
from unittest import mock

backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient

import main
from labs import api as labs_api
from labs import sessions as sessions_mod
from labs.sessions import COMPLETED, MAX_LIVE_SESSIONS_PER_OWNER, LabError, SessionService, _now

client = TestClient(main.app)
run = asyncio.run


def setup_function():
    client.cookies.clear()
    sessions_mod.service._sessions.clear()
    labs_api._check_start_rate.clear()  # also resets the per-client guest limiter
    sessions_mod.service._providers["mock"]._envs.clear()
    # These tests exercise session bounds, not billing: act as a subscribed
    # user so entitlement never interferes.
    setup_function._patcher = mock.patch.object(labs_api, "is_subscribed", return_value=True)
    setup_function._patcher.start()


def teardown_function():
    patcher = getattr(setup_function, "_patcher", None)
    if patcher:
        patcher.stop()
        setup_function._patcher = None


def test_one_visitor_cannot_hoard_live_sessions_over_http():
    for _ in range(MAX_LIVE_SESSIONS_PER_OWNER):
        assert client.post("/api/labs/net-vlan-001/start").status_code == 200
    r = client.post("/api/labs/net-vlan-001/start")
    assert r.status_code == 400 and "Exit one first" in r.json()["detail"]
    # A different browser from the SAME client address is a rotated guest
    # cookie, not a new budget: still capped (per-client guest cap).
    assert TestClient(main.app).post("/api/labs/net-vlan-001/start").status_code == 400
    # Per client, not global: a guest from a different address is unaffected.
    other = TestClient(main.app)
    assert other.post("/api/labs/net-vlan-001/start",
                      headers={"X-Forwarded-For": "203.0.113.9"}).status_code == 200


def test_global_docker_cap_survives_guest_cookie_rotation(monkeypatch):
    """L-06 regression: guest ids live in a client-held cookie, so discarding
    it mints a new identity and defeats the per-owner caps. (Server signing
    stops a guest from claiming *someone else's* id, not from dropping their
    own.) The GLOBAL live-Docker cap must still refuse once the limit is
    reached, no matter how many identities the caller mints. (Cap lowered via
    monkeypatch so the test need not start 50 real sessions; the production
    value is MAX_LIVE_DOCKER_SESSIONS_GLOBAL.)"""
    monkeypatch.setattr(sessions_mod, "MAX_LIVE_DOCKER_SESSIONS_GLOBAL", 3)
    # Distinct client addresses, so the per-client guest cap (3 Docker) is
    # not what bites here — the global cap is the backstop under test.
    for i in range(3):
        browser = TestClient(main.app)  # fresh guest cookie each time
        assert browser.post("/api/labs/py-basics-001/start",
                            headers={"X-Forwarded-For": f"203.0.113.{10 + i}"}).status_code == 200
    rotated = TestClient(main.app)
    r = rotated.post("/api/labs/py-basics-001/start",
                     headers={"X-Forwarded-For": "203.0.113.99"})
    assert r.status_code == 400 and "Too many live container labs" in r.json()["detail"]
    # Mock labs are unaffected by the Docker cap: a new guest can still start one.
    assert TestClient(main.app).post(
        "/api/labs/net-vlan-001/start",
        headers={"X-Forwarded-For": "203.0.113.99"}).status_code == 200


def test_exiting_a_lab_frees_a_slot():
    ids = [client.post("/api/labs/net-vlan-001/start").json()["id"] for _ in range(MAX_LIVE_SESSIONS_PER_OWNER)]
    assert client.post("/api/labs/net-vlan-001/start").status_code == 400
    assert client.delete(f"/api/labs/sessions/{ids[0]}").status_code == 204
    assert client.post("/api/labs/net-vlan-001/start").status_code == 200


def test_start_sweeps_sessions_whose_window_has_passed():
    svc = SessionService()
    stale = run(svc.start("net-vlan-001", "guest:abc"))
    stale.status = COMPLETED
    stale.expires_at = _now() - timedelta(minutes=1)
    fresh = run(svc.start("net-vlan-001", "guest:abc"))  # sweeps on the way in
    assert stale.id not in svc._sessions
    assert fresh.id in svc._sessions


def test_completed_results_survive_until_the_window_closes():
    svc = SessionService()
    done = run(svc.start("net-vlan-001", "guest:abc"))
    done.status = COMPLETED
    run(svc.cleanup_expired())
    assert svc.get(done.id, "guest:abc").status == COMPLETED


def test_expired_sessions_are_forgotten():
    svc = SessionService()
    old = run(svc.start("net-vlan-001", "guest:abc"))
    old.expires_at = _now() - timedelta(minutes=1)
    assert run(svc.cleanup_expired()) == 1
    assert old.id not in svc._sessions
    try:
        svc.get(old.id, "guest:abc")
    except LabError as err:
        assert err.code == "not_found"
    else:
        raise AssertionError("expected the swept session to be gone")
