import os
import sys
from pathlib import Path
from unittest import mock

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient

import db
import main
from auth import magic as magic_mod
from auth.identity import OAuthIdentity, upsert_identity

client = TestClient(main.app, follow_redirects=False)


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    magic_mod._hits.clear()
    for k in ("SMTP_HOST", "MAGIC_LINK_FROM"):
        os.environ.pop(k, None)


def _configure(monkeypatch):
    monkeypatch.setenv("SMTP_HOST", "smtp.example.com")
    monkeypatch.setenv("MAGIC_LINK_FROM", "Road to CISSP <signin@example.com>")


def test_unconfigured_503_and_provider_hidden():
    assert client.post("/api/auth/magic-link", json={"email": "a@example.com"}).status_code == 503
    assert "email" not in client.get("/api/auth/providers").json()["providers"]


def test_request_sends_link_and_callback_signs_in_once(monkeypatch):
    _configure(monkeypatch)
    assert "email" in client.get("/api/auth/providers").json()["providers"]
    with mock.patch.object(magic_mod, "send_link") as send:
        r = client.post("/api/auth/magic-link", json={"email": "Ada@Example.com", "locale": "fr"})
    assert r.status_code == 200
    url = send.call_args[0][1]
    assert send.call_args[0][0] == "ada@example.com"
    token = url.split("token=")[1]
    r = client.get(f"/api/auth/magic-link/callback?token={token}")
    assert r.status_code == 302 and "rtc_session" in r.headers.get("set-cookie", "")
    # single-use: replay fails
    r = client.get(f"/api/auth/magic-link/callback?token={token}")
    assert "error=magic_link" in r.headers["location"]


def test_magic_link_merges_with_oauth_verified_email(monkeypatch):
    _configure(monkeypatch)
    with db.SessionLocal() as s:
        u = upsert_identity(s, OAuthIdentity("google", "g-1", "ada@example.com", True, "Ada"))
        s.commit()
        uid = u.id
    with mock.patch.object(magic_mod, "send_link") as send:
        client.post("/api/auth/magic-link", json={"email": "ada@example.com"})
    token = send.call_args[0][1].split("token=")[1]
    client.get(f"/api/auth/magic-link/callback?token={token}")
    me = client.get("/api/auth/me")
    assert me.status_code == 200 and me.json()["id"] == uid
    assert me.json()["providers"] == ["email", "google"]


def test_invalid_email_and_rate_limit(monkeypatch):
    _configure(monkeypatch)
    assert client.post("/api/auth/magic-link", json={"email": "nope"}).status_code == 422
    with mock.patch.object(magic_mod, "send_link"):
        for _ in range(3):
            assert client.post("/api/auth/magic-link", json={"email": "a@example.com"}).status_code == 200
        assert client.post("/api/auth/magic-link", json={"email": "a@example.com"}).status_code == 429
