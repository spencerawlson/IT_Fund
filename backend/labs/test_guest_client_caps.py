"""Guest lab budgets survive cookie rotation (threat-model fix 2, F2).

Guest ids are server-signed (auth.deps), so a forged cookie is never
honored — but dropping the cookie mints a fresh signed guest, which used
to reset every per-owner cap (5 live / 3 Docker / 30 starts per hour).
Guest budgets are now also counted per hashed client address
(auth.deps.guest_client_key): rotation from the same address gains
nothing, a different address is a different budget, and signed-in users
keep only their per-owner limits.
"""
import os
import sys
from pathlib import Path
from unittest import mock

os.environ["COOKIE_INSECURE"] = "1"  # allow the session cookie over http in tests

backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi import Request
from fastapi.testclient import TestClient

import db
import main
from auth.deps import GUEST_COOKIE, guest_client_key, verify_guest_token
from auth.sessions import COOKIE_NAME, create_session
from db_models import User
from labs import api as labs_api
from labs import sessions as sessions_mod
from labs.sessions import (
    MAX_LIVE_DOCKER_SESSIONS_PER_GUEST_CLIENT,
    MAX_LIVE_SESSIONS_PER_GUEST_CLIENT,
)

# Free-tier labs: py-basics-001 is Docker-backed, net-vlan-001 is mock.
# (conftest routes the docker provider name to mock; the cap keys on the
# lab's declared provider, so Docker caps still apply.)
DOCKER_LAB = "/api/labs/py-basics-001/start"
MOCK_LAB = "/api/labs/net-vlan-001/start"
IP_A = {"X-Forwarded-For": "203.0.113.7"}
IP_B = {"X-Forwarded-For": "203.0.113.8"}


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    sessions_mod.service._sessions.clear()
    labs_api._check_start_rate.clear()  # also resets the per-client guest limiter
    labs_api._check_exec_rate.clear()
    sessions_mod.service._providers["mock"]._envs.clear()
    # Entitlement is not under test here (free labs are open anyway);
    # neutralize it so signed-in flows never trip over billing.
    setup_function._patcher = mock.patch.object(labs_api, "is_subscribed", return_value=True)
    setup_function._patcher.start()


def teardown_function():
    patcher = getattr(setup_function, "_patcher", None)
    if patcher:
        patcher.stop()
        setup_function._patcher = None


def _guest():
    """A fresh anonymous browser: its own cookie jar, so each call is a
    rotated guest identity."""
    return TestClient(main.app)


def _user(uid: str):
    with db.SessionLocal() as s:
        if s.get(User, uid) is None:
            s.add(User(id=uid, display_name=uid, email=f"{uid}@example.com"))
            s.flush()
        raw = create_session(s, uid)
        s.commit()
    return {COOKIE_NAME: raw}


def test_first_visit_guest_can_start_free_labs():
    visitor = _guest()  # no cookies at all
    r = visitor.post(DOCKER_LAB, headers=IP_A)
    assert r.status_code == 200 and r.json()["status"] == "RUNNING"
    assert verify_guest_token(r.cookies[GUEST_COOKIE]) is not None  # server-issued
    assert visitor.post(MOCK_LAB, headers=IP_A).status_code == 200


def test_cookie_rotation_does_not_reset_docker_cap():
    for _ in range(MAX_LIVE_DOCKER_SESSIONS_PER_GUEST_CLIENT):
        assert _guest().post(DOCKER_LAB, headers=IP_A).status_code == 200
    # A brand-new guest identity from the same client address: capped.
    r = _guest().post(DOCKER_LAB, headers=IP_A)
    assert r.status_code == 400 and "live container labs" in r.json()["detail"]
    # Mock labs still fit under the general per-client cap...
    assert _guest().post(MOCK_LAB, headers=IP_A).status_code == 200
    # ...and a different client address has its own budget.
    assert _guest().post(DOCKER_LAB, headers=IP_B).status_code == 200


def test_cookie_rotation_does_not_reset_live_session_cap():
    for _ in range(MAX_LIVE_SESSIONS_PER_GUEST_CLIENT):
        assert _guest().post(MOCK_LAB, headers=IP_A).status_code == 200
    r = _guest().post(MOCK_LAB, headers=IP_A)
    assert r.status_code == 400 and "Exit one first" in r.json()["detail"]
    assert _guest().post(MOCK_LAB, headers=IP_B).status_code == 200


def test_forged_guest_cookie_is_not_honored_and_gains_no_budget():
    for _ in range(MAX_LIVE_DOCKER_SESSIONS_PER_GUEST_CLIENT):
        assert _guest().post(DOCKER_LAB, headers=IP_A).status_code == 200
    forger = _guest()
    forger.cookies.set(GUEST_COOKIE, "aaaaaaaaaaaaaaaaaaaaaaaaaa.deadbeef")
    r = forger.post(DOCKER_LAB, headers=IP_A)
    # The per-client budget still refuses, forged identity or not.
    assert r.status_code == 400
    # And the forged value is never adopted: the next successful call
    # issues a fresh server-signed id instead.
    r = forger.post(MOCK_LAB, headers=IP_A)
    assert r.status_code == 200
    assert verify_guest_token(r.cookies[GUEST_COOKIE]) is not None
    assert r.cookies[GUEST_COOKIE] != "aaaaaaaaaaaaaaaaaaaaaaaaaa.deadbeef"


def test_cookie_rotation_does_not_reset_start_rate():
    # 30 guest starts/hour per client: start-and-exit so the concurrent
    # caps never bite, rotating the guest identity every time.
    for _ in range(30):
        browser = _guest()
        started = browser.post(MOCK_LAB, headers=IP_A)
        assert started.status_code == 200
        assert browser.delete(f"/api/labs/sessions/{started.json()['id']}").status_code == 204
    r = _guest().post(MOCK_LAB, headers=IP_A)
    assert r.status_code == 429
    # A different client address is unaffected.
    assert _guest().post(MOCK_LAB, headers=IP_B).status_code == 200


def test_signed_in_user_is_not_counted_against_guest_client_budget():
    # Exhaust the guest Docker budget from this address...
    for _ in range(MAX_LIVE_DOCKER_SESSIONS_PER_GUEST_CLIENT):
        assert _guest().post(DOCKER_LAB, headers=IP_A).status_code == 200
    assert _guest().post(DOCKER_LAB, headers=IP_A).status_code == 400
    # ...a signed-in user from the same address keeps their own per-owner
    # limit and can still start.
    browser = _guest()
    r = browser.post(DOCKER_LAB, headers=IP_A, cookies=_user("cap-user"))
    assert r.status_code == 200


def _request(peer: str, headers: dict) -> Request:
    return Request({
        "type": "http",
        "method": "POST",
        "path": "/api/labs/py-basics-001/start",
        "headers": [(k.lower().encode(), v.encode()) for k, v in headers.items()],
        "client": (peer, 12345),
    })


def test_client_key_uses_last_xff_entry_behind_a_trusted_proxy():
    # Earlier XFF entries are client-supplied; the last is the address the
    # nearest proxy observed. Spoofing the head of the chain changes nothing.
    spoofed = _request("127.0.0.1", {"X-Forwarded-For": "198.51.100.1, 203.0.113.7"})
    honest = _request("127.0.0.1", {"X-Forwarded-For": "203.0.113.7"})
    assert guest_client_key(spoofed) == guest_client_key(honest)
    # CF-Connecting-IP (set by Cloudflare itself) wins when present.
    via_cf = _request("127.0.0.1", {"CF-Connecting-IP": "203.0.113.7",
                                    "X-Forwarded-For": "198.51.100.1"})
    assert guest_client_key(via_cf) == guest_client_key(honest)
    # The raw address never appears in the key.
    assert "203.0.113.7" not in guest_client_key(honest)


def test_client_key_ignores_forwarding_headers_from_untrusted_peer():
    # A direct (public) peer claiming to forward for someone else is the
    # client itself: rotating the header cannot rotate the budget.
    a = _request("203.0.113.7", {"X-Forwarded-For": "198.51.100.1",
                                 "CF-Connecting-IP": "198.51.100.2"})
    b = _request("203.0.113.7", {"X-Forwarded-For": "192.0.2.55"})
    assert guest_client_key(a) == guest_client_key(b)
    other = _request("203.0.113.8", {})
    assert guest_client_key(other) != guest_client_key(a)
