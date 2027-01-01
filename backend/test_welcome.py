import os, sys
from pathlib import Path
from unittest import mock
os.environ["COOKIE_INSECURE"] = "1"
backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path: sys.path.insert(0, str(backend_dir))
from fastapi.testclient import TestClient
import db, main, welcome
from db_models import EmailConsent, EmailSuppression, WelcomeSend
client = TestClient(main.app, follow_redirects=False)
KEYS = ("SMTP_HOST","WELCOME_FROM","CASL_POSTAL_ADDRESS","WELCOME_TOKEN_KEY","FRONTEND_URL","WELCOME_CRON_TOKEN")
def setup_function():
    db.configure("sqlite+pysqlite:///:memory:"); db.init_db()
    for k in KEYS: os.environ.pop(k, None)
def _cfg(monkeypatch):
    monkeypatch.setenv("SMTP_HOST","smtp.example.com")
    monkeypatch.setenv("WELCOME_FROM","Road to CISSP <hello@road2cissp.com>")
    monkeypatch.setenv("CASL_POSTAL_ADDRESS","123 Example St, Montreal QC H1A 1A1, Canada")
    monkeypatch.setenv("WELCOME_TOKEN_KEY","test-key")
    monkeypatch.setenv("FRONTEND_URL","https://www.road2cissp.com")
def test_fail_closed_unconfigured(monkeypatch):
    assert welcome.configured() is False
    assert welcome.run_due() == {"sent":0,"skipped":0,"disabled":True}
    assert client.get("/api/auth/providers").json()["marketing_email"] is False
    monkeypatch.setenv("SMTP_HOST","x"); assert welcome.configured() is False
def test_enroll_send_headers_footer(monkeypatch):
    _cfg(monkeypatch)
    with db.SessionLocal() as s:
        welcome.record_consent(s,"Ada@Example.com","fr","signup-checkbox","1.2.3.4","u1")
        assert welcome.enroll(s,"ada@example.com","u1") == 5; s.commit()
    sent=[]
    with mock.patch("billing.is_subscribed", return_value=False):
        out = welcome.run_due(send=sent.append)
    assert out["sent"] == 1 and len(sent) == 1  # only Day 0 due
    msg = sent[0]
    assert "5 leçons gratuites" in msg["Subject"]
    assert "List-Unsubscribe=One-Click" == msg["List-Unsubscribe-Post"]
    body = msg.get_content()
    assert "123 Example St" in body and "/api/welcome/unsubscribe?token=" in body and "[Leçon 1]" not in body
def test_unsubscribe_get_confirm_post_suppresses(monkeypatch):
    _cfg(monkeypatch)
    with db.SessionLocal() as s:
        welcome.record_consent(s,"a@example.com","en","signup-checkbox",""); welcome.enroll(s,"a@example.com"); s.commit()
    token = welcome.sign("a@example.com")
    r = client.get(f"/api/welcome/unsubscribe?token={token}"); assert r.status_code == 200
    with db.SessionLocal() as s: assert s.get(EmailSuppression,"a@example.com") is None  # GET no action
    r = client.post(f"/api/welcome/unsubscribe?token={token}"); assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(EmailSuppression,"a@example.com") is not None
        assert s.get(EmailConsent,"a@example.com").withdrawn_at is not None
    assert welcome.run_due(send=lambda m: (_ for _ in ()).throw(AssertionError))["sent"] == 0
    assert client.post("/api/welcome/unsubscribe?token=bad.token").status_code == 400
def test_stop_on_subscribe(monkeypatch):
    _cfg(monkeypatch)
    with db.SessionLocal() as s:
        welcome.record_consent(s,"b@example.com","es","signup-checkbox","","u2")
        welcome.enroll(s,"b@example.com","u2"); s.commit()
    with mock.patch("billing.is_subscribed", return_value=True):
        out = welcome.run_due(send=lambda m: (_ for _ in ()).throw(AssertionError))
    assert out == {"sent":0,"skipped":1,"disabled":False}
def test_run_due_endpoint_token_gate(monkeypatch):
    _cfg(monkeypatch); monkeypatch.setenv("WELCOME_CRON_TOKEN","cron-secret")
    assert client.post("/api/welcome/run-due").status_code == 404
    r = client.post("/api/welcome/run-due", headers={"X-Welcome-Cron-Token":"cron-secret"})
    assert r.status_code == 200 and r.json()["disabled"] is False
def test_copy_complete_no_annual():
    for lang in ("en","fr","es"):
        assert len(welcome.COPY[lang]) == 5
        assert "250" not in str(welcome.COPY[lang])
