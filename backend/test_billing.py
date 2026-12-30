"""Tests for Stripe billing (backend/billing.py). Stripe is fully mocked — no network."""
import os
import sys
import types
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

# ---- fake stripe module (the real package may not be installed) ----
fake_stripe = types.ModuleType("stripe")
fake_stripe.api_key = None


class _FakeCheckoutSession:
    @staticmethod
    def create(**kwargs):
        _calls["checkout_create"] = kwargs
        return types.SimpleNamespace(url="https://checkout.stripe.test/s/abc", id="cs_test_1")


class _FakeCustomer:
    @staticmethod
    def create(**kwargs):
        _calls["customer_create"] = kwargs
        return types.SimpleNamespace(id="cus_test_1")


class _FakeSubscription:
    cancel_calls = []
    cancel_mode = "ok"  # "ok" | "already_canceled" | "fail"

    @staticmethod
    def retrieve(sub_id):
        _calls["sub_retrieve"] = sub_id
        return {
            "id": sub_id,
            "customer": "cus_test_1",
            "status": "active",
            "current_period_end": 1893456000,  # 2030-01-01
            "metadata": {},
        }

    modify_calls = []
    modify_mode = "ok"  # "ok" | "fail"

    @staticmethod
    def modify(sub_id, **kwargs):
        _FakeSubscription.modify_calls.append((sub_id, kwargs))
        if _FakeSubscription.modify_mode == "fail":
            raise RuntimeError("stripe down")
        return {
            "id": sub_id,
            "customer": "cus_test_1",
            "status": "active",
            "current_period_end": 1893456000,  # 2030-01-01
            "cancel_at_period_end": kwargs.get("cancel_at_period_end", False),
            "metadata": {},
        }

    @staticmethod
    def cancel(sub_id):
        _FakeSubscription.cancel_calls.append(sub_id)
        if _FakeSubscription.cancel_mode == "already_canceled":
            raise RuntimeError("subscription already canceled")
        if _FakeSubscription.cancel_mode == "fail":
            raise RuntimeError("stripe down")
        return {"id": sub_id, "status": "canceled"}


class _FakeInvoice:
    subscription = "sub_test_1"

    @staticmethod
    def retrieve(invoice_id):
        _calls["invoice_retrieve"] = invoice_id
        return types.SimpleNamespace(subscription=_FakeInvoice.subscription, id=invoice_id)


class _FakePortalSession:
    @staticmethod
    def create(**kwargs):
        _calls["portal_create"] = kwargs
        return types.SimpleNamespace(url="https://billing.stripe.test/p/abc")


class _FakeWebhook:
    mode = "ok"  # "ok" | "bad_sig"

    @staticmethod
    def construct_event(payload, sig, secret):
        if _FakeWebhook.mode == "bad_sig":
            raise ValueError("bad signature")
        _calls["webhook_secret"] = secret
        import json

        return json.loads(payload.decode())


fake_stripe.checkout = types.SimpleNamespace(Session=_FakeCheckoutSession)
fake_stripe.Customer = _FakeCustomer
fake_stripe.Subscription = _FakeSubscription
fake_stripe.Invoice = _FakeInvoice
fake_stripe.billing_portal = types.SimpleNamespace(Session=_FakePortalSession)
fake_stripe.Webhook = _FakeWebhook
sys.modules["stripe"] = fake_stripe

_calls = {}

from fastapi.testclient import TestClient  # noqa: E402

import billing  # noqa: E402
import db  # noqa: E402
import main  # noqa: E402
from auth.identity import OAuthIdentity, upsert_identity  # noqa: E402
from auth.sessions import COOKIE_NAME, create_session  # noqa: E402
from db_models import Subscription  # noqa: E402

client = TestClient(main.app)

KEYS = {
    "STRIPE_SECRET_KEY": "sk_test_fake",
    "STRIPE_WEBHOOK_SECRET": "whsec_fake",
    "STRIPE_PRICE_ID": "price_fake",
}


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    _calls.clear()
    _FakeWebhook.mode = "ok"
    _FakeSubscription.cancel_calls = []
    _FakeSubscription.cancel_mode = "ok"
    _FakeSubscription.modify_calls = []
    _FakeSubscription.modify_mode = "ok"
    _FakeInvoice.subscription = "sub_test_1"
    for k, v in KEYS.items():
        os.environ[k] = v


def teardown_function():
    for k in KEYS:
        os.environ.pop(k, None)


def _signed_in(sub="u1", email="u1@example.com"):
    with db.SessionLocal() as s:
        user = upsert_identity(s, OAuthIdentity("google", sub, email, True, "U"))
        raw = create_session(s, user.id)
        s.commit()
        uid = user.id
    return {COOKIE_NAME: raw}, uid


def _set_sub(uid, status="active", customer="cus_test_1", current_period_end=None,
             past_due_since=None, sub_id="sub_test_1"):
    with db.SessionLocal() as s:
        s.merge(
            Subscription(
                user_id=uid,
                stripe_customer_id=customer,
                stripe_subscription_id=sub_id,
                status=status,
                current_period_end=current_period_end,
                past_due_since=past_due_since,
            )
        )
        s.commit()


# ---------- is_subscribed ----------


def test_is_subscribed_active_and_trialing():
    _, uid = _signed_in()
    assert billing.is_subscribed(uid) is False
    _set_sub(uid, "active")
    assert billing.is_subscribed(uid) is True
    _set_sub(uid, "trialing")
    assert billing.is_subscribed(uid) is True
    _set_sub(uid, "canceled")
    assert billing.is_subscribed(uid) is False
    _set_sub(uid, "past_due")
    assert billing.is_subscribed(uid) is False


def test_is_subscribed_enforces_current_period_end():
    # F-10: an active row whose period provably ended grants no access.
    _, uid = _signed_in()
    now = datetime.now(timezone.utc)
    _set_sub(uid, "active", current_period_end=now - timedelta(days=1))
    assert billing.is_subscribed(uid) is False
    _set_sub(uid, "active", current_period_end=now + timedelta(days=30))
    assert billing.is_subscribed(uid) is True
    _set_sub(uid, "trialing", current_period_end=now - timedelta(days=1))
    assert billing.is_subscribed(uid) is False
    # Within the 5-minute clock-skew grace, a just-ended period still counts.
    _set_sub(uid, "active", current_period_end=now - timedelta(minutes=2))
    assert billing.is_subscribed(uid) is True
    # No period end recorded (legacy row): the status alone decides.
    _set_sub(uid, "active", current_period_end=None)
    assert billing.is_subscribed(uid) is True


def test_is_subscribed_past_due_seven_day_grace():
    # Policy (2026-11-11): past_due keeps access for 7 days from the day it
    # went past_due, then access is revoked.
    _, uid = _signed_in()
    now = datetime.now(timezone.utc)
    _set_sub(uid, "past_due", past_due_since=now - timedelta(days=3))
    assert billing.is_subscribed(uid) is True
    _set_sub(uid, "past_due", past_due_since=now - timedelta(days=6, hours=23))
    assert billing.is_subscribed(uid) is True
    _set_sub(uid, "past_due", past_due_since=now - timedelta(days=8))
    assert billing.is_subscribed(uid) is False
    # No anchor (legacy row, never synced since the anchor shipped): fail closed.
    _set_sub(uid, "past_due", past_due_since=None)
    assert billing.is_subscribed(uid) is False


def test_past_due_grace_flows_through_status_endpoint():
    cookies, uid = _signed_in()
    now = datetime.now(timezone.utc)
    _set_sub(uid, "past_due", past_due_since=now - timedelta(days=1))
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["subscribed"] is True
    assert r.json()["status"] == "past_due"
    _set_sub(uid, "past_due", past_due_since=now - timedelta(days=8))
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["subscribed"] is False


def test_owner_bypass_never_billed(monkeypatch):
    monkeypatch.setenv("BILLING_OWNER_EMAILS", "owner@example.com, second@example.com")
    _, owner_uid = _signed_in(sub="owner1", email="Owner@Example.com")  # case-insensitive
    _, other_uid = _signed_in(sub="other1", email="other@example.com")
    assert billing.is_owner(owner_uid) is True
    assert billing.is_subscribed(owner_uid) is True  # no subscription row needed
    assert billing.is_owner(other_uid) is False
    assert billing.is_subscribed(other_uid) is False


# ---------- auth + 503 gating ----------


def test_checkout_requires_auth():
    client.cookies.clear()
    assert client.post("/api/billing/checkout").status_code == 401


def test_checkout_503_without_key():
    cookies, _ = _signed_in()
    os.environ.pop("STRIPE_SECRET_KEY")
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 503
    assert "STRIPE_SECRET_KEY" in r.json()["detail"]


def test_status_works_without_stripe_key():
    # F-04: GET /billing/status is a local DB read — it must not require
    # Stripe to be configured.
    cookies, uid = _signed_in()
    os.environ.pop("STRIPE_SECRET_KEY")
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.status_code == 200
    assert r.json() == {"subscribed": False, "status": "none", "provider": None, "plan": None, "current_period_end": None, "cancel_at_period_end": False}
    _set_sub(uid, "active")
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["subscribed"] is True
    assert r.json()["status"] == "active"


# ---------- checkout ----------


def test_checkout_creates_session_and_customer():
    cookies, uid = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["checkout_url"].startswith("https://checkout.stripe.test/")
    assert _calls["checkout_create"]["customer"] == "cus_test_1"
    assert _calls["checkout_create"]["mode"] == "subscription"
    assert _calls["checkout_create"]["line_items"] == [{"price": "price_fake", "quantity": 1}]
    # customer row persisted
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row is not None and row.stripe_customer_id == "cus_test_1"


def test_checkout_disables_managed_payments_and_uses_v2_key():
    # 2026-11-23: Stripe's Managed Payments (default-on for this account)
    # requires every product to carry a tax_code; ours have none, so
    # Session.create 400s ("the product tax code is missing" — ten 400s in
    # the Stripe Logs, both plans). The session must be created with
    # Managed Payments off. The idempotency key is v2 because Stripe cached
    # the v1 keys' 400 responses and replays them for up to 24h (proven:
    # the 05:14 annual request replayed the original req_7ImuZFRmhWx8m0).
    cookies, uid = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["managed_payments"] == {"enabled": False}
    assert _calls["checkout_create"]["idempotency_key"] == f"checkout:{uid}:monthly:price_fake:v2"


def test_checkout_reuses_existing_customer():
    cookies, uid = _signed_in()
    _set_sub(uid, "canceled", customer="cus_existing")
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["customer"] == "cus_existing"
    assert "customer_create" not in _calls  # no duplicate customer


def _checkout(cookies, attribution_tag=None):
    import json

    if attribution_tag is None:
        return client.post("/api/billing/checkout", cookies=cookies)
    return client.post(
        "/api/billing/checkout",
        cookies=cookies,
        content=json.dumps({"attribution_tag": attribution_tag}).encode(),
        headers={"Content-Type": "application/json"},
    )


def test_checkout_passes_ventoryn_attribution_when_configured(monkeypatch):
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    r = _checkout(cookies, attribution_tag="vtn_abc123.def456")
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"] == {
        "user_id": uid,
        "ventoryn_site_id": "aaaaaaaaaaaaaaaaaaaaaaaa",
        "ventoryn_tag": "vtn_abc123.def456",
    }
    with db.SessionLocal() as s:
        from db_models import User

        assert s.get(User, uid).attribution_tag == "vtn_abc123.def456"


def test_checkout_always_carries_the_default_site_id():
    # No VENTORYN_SITE_ID set: the Road to CISSP default is used, so
    # Ventoryn counts every sale (attributed when a tag rides along).
    cookies, uid = _signed_in()
    r = _checkout(cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"] == {
        "user_id": uid, "ventoryn_site_id": "418e926be25e251d95badb9e"}


def test_checkout_ventoryn_metadata_can_be_turned_off(monkeypatch):
    # "off" (or any malformed id) keeps Ventoryn metadata out entirely,
    # but the tag is still recorded on the user's own row.
    monkeypatch.setenv("VENTORYN_SITE_ID", "off")
    cookies, uid = _signed_in()
    r = _checkout(cookies, attribution_tag="vtn_abc123.def456")
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"] == {"user_id": uid}
    with db.SessionLocal() as s:
        from db_models import User

        assert s.get(User, uid).attribution_tag == "vtn_abc123.def456"


def test_checkout_rejects_malformed_attribution_tag(monkeypatch):
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    r = _checkout(cookies, attribution_tag="<script>alert(1)</script>")
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"] == {
        "user_id": uid, "ventoryn_site_id": "aaaaaaaaaaaaaaaaaaaaaaaa"}
    with db.SessionLocal() as s:
        from db_models import User

        assert s.get(User, uid).attribution_tag is None


def test_checkout_attribution_is_first_touch_only(monkeypatch):
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    _checkout(cookies, attribution_tag="vtn_first.aaa111")
    r = _checkout(cookies, attribution_tag="vtn_second.bbb222")
    assert r.status_code == 200
    # Later checkout calls still pass through whatever tag arrives (the
    # frontend itself is first-touch — see attribution.test.js), but the
    # user's own recorded tag never changes once set.
    assert _calls["checkout_create"]["metadata"]["ventoryn_tag"] == "vtn_second.bbb222"
    with db.SessionLocal() as s:
        from db_models import User

        assert s.get(User, uid).attribution_tag == "vtn_first.aaa111"


def _set_attribution(uid, tag, captured_at):
    """Seed a user's stored attribution record directly (as if an
    earlier capture had recorded it)."""
    with db.SessionLocal() as s:
        from db_models import User

        user = s.get(User, uid)
        user.attribution_tag = tag
        user.attribution_captured_at = captured_at
        s.commit()


def _stored_attribution(uid):
    with db.SessionLocal() as s:
        from db_models import User

        user = s.get(User, uid)
        captured = user.attribution_captured_at
        if captured is not None and captured.tzinfo is None:  # SQLite returns naive datetimes
            captured = captured.replace(tzinfo=timezone.utc)
        return user.attribution_tag, captured


def test_checkout_subscription_data_carries_attribution_tag(monkeypatch):
    # Phase 3 (1): the tag must land on the Subscription object itself
    # (subscription_data), not only on the Checkout Session, so later
    # subscription events carry it without a customer lookup.
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    r = _checkout(cookies, attribution_tag="vtn_abc123.def456")
    assert r.status_code == 200
    expected = {
        "user_id": uid,
        "ventoryn_site_id": "aaaaaaaaaaaaaaaaaaaaaaaa",
        "ventoryn_tag": "vtn_abc123.def456",
    }
    assert _calls["checkout_create"]["metadata"] == expected
    assert _calls["checkout_create"]["subscription_data"] == {"metadata": expected}


def test_checkout_records_attribution_captured_at(monkeypatch):
    # Phase 3 (2): the capture time is recorded alongside the tag, so
    # the 30-day window can be enforced server-side.
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    before = datetime.now(timezone.utc)
    r = _checkout(cookies, attribution_tag="vtn_abc123.def456")
    assert r.status_code == 200
    tag, captured = _stored_attribution(uid)
    assert tag == "vtn_abc123.def456"
    assert captured is not None
    assert before <= captured <= datetime.now(timezone.utc)


def test_checkout_uses_stored_tag_when_no_request_tag():
    # Phase 3 (2) fallback chain: with no tag on the request, a stored
    # tag still inside the 30-day window rides to Stripe.
    cookies, uid = _signed_in()
    _set_attribution(uid, "vtn_stored.aaa111", datetime.now(timezone.utc))
    r = _checkout(cookies)
    assert r.status_code == 200
    expected = {
        "user_id": uid,
        "ventoryn_site_id": "418e926be25e251d95badb9e",
        "ventoryn_tag": "vtn_stored.aaa111",
    }
    assert _calls["checkout_create"]["metadata"] == expected
    assert _calls["checkout_create"]["subscription_data"] == {"metadata": expected}


def test_checkout_ignores_expired_stored_tag():
    # Phase 3 (2): a stored tag older than 30 days no longer attributes.
    cookies, uid = _signed_in()
    _set_attribution(uid, "vtn_old.aaa111", datetime.now(timezone.utc) - timedelta(days=31))
    r = _checkout(cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"] == {
        "user_id": uid, "ventoryn_site_id": "418e926be25e251d95badb9e"}
    assert _calls["checkout_create"]["subscription_data"] == {
        "metadata": {"user_id": uid, "ventoryn_site_id": "418e926be25e251d95badb9e"}}
    # The stale record itself is left alone until a fresh capture arrives.
    tag, _ = _stored_attribution(uid)
    assert tag == "vtn_old.aaa111"


def test_checkout_fresh_request_tag_replaces_expired_stored_tag(monkeypatch):
    # Phase 3 (2): an expired stored tag may be overwritten by a fresh
    # capture — the old campaign no longer owns the visit.
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    _set_attribution(uid, "vtn_old.aaa111", datetime.now(timezone.utc) - timedelta(days=31))
    r = _checkout(cookies, attribution_tag="vtn_fresh.bbb222")
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"]["ventoryn_tag"] == "vtn_fresh.bbb222"
    tag, captured = _stored_attribution(uid)
    assert tag == "vtn_fresh.bbb222"
    assert captured is not None
    assert datetime.now(timezone.utc) - captured < timedelta(seconds=60)


def test_checkout_keeps_fresh_stored_tag_in_db(monkeypatch):
    # Phase 3 (2): a fresh stored tag is first-touch — a different
    # request tag still rides to Stripe for this subscription, but the
    # account record keeps the tag (and capture time) that brought the
    # visitor in.
    monkeypatch.setenv("VENTORYN_SITE_ID", "aaaaaaaaaaaaaaaaaaaaaaaa")
    cookies, uid = _signed_in()
    captured_at = datetime.now(timezone.utc) - timedelta(hours=1)
    _set_attribution(uid, "vtn_first.aaa111", captured_at)
    r = _checkout(cookies, attribution_tag="vtn_second.bbb222")
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"]["ventoryn_tag"] == "vtn_second.bbb222"
    tag, captured = _stored_attribution(uid)
    assert tag == "vtn_first.aaa111"
    assert captured == captured_at


def test_checkout_records_attribution_before_creating_session(monkeypatch):
    # Phase 3 (5): the attribution DB write happens before the Stripe
    # session is created, so a DB failure fails checkout cleanly with
    # no session created — instead of losing the checkout URL after
    # the session already exists.
    cookies, _ = _signed_in()

    def failing_record(user_id, attribution_tag):
        raise RuntimeError("db down")

    monkeypatch.setattr(billing, "_record_attribution", failing_record)
    with pytest.raises(RuntimeError):
        _checkout(cookies, attribution_tag="vtn_abc123.def456")
    assert "checkout_create" not in _calls  # no Stripe session was created


def test_checkout_works_with_no_body_at_all():
    # The existing no-body call path (pre-attribution) must keep working.
    cookies, uid = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"] == {
        "user_id": uid, "ventoryn_site_id": "418e926be25e251d95badb9e"}


def test_checkout_503_without_price():
    cookies, _ = _signed_in()
    os.environ.pop("STRIPE_PRICE_ID")
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 503
    assert "STRIPE_PRICE_ID" in r.json()["detail"]


def test_checkout_409_when_already_subscribed():
    # F-07: an active subscriber must not get a second Checkout Session.
    cookies, uid = _signed_in()
    _set_sub(uid, "active")
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 409
    assert "checkout_create" not in _calls  # no new Checkout Session


def test_checkout_passes_idempotency_key_and_subscription_data():
    # F-07 (idempotency key) + F-11 (user_id on the Subscription object).
    # Key is v2 since 2026-11-23: the v1 keys cached Stripe's 400s.
    cookies, uid = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["idempotency_key"] == f"checkout:{uid}:monthly:price_fake:v2"
    assert _calls["checkout_create"]["subscription_data"] == {
        "metadata": {"user_id": uid, "ventoryn_site_id": "418e926be25e251d95badb9e"}
    }


# ---------- status ----------


def test_status_none_when_never_subscribed():
    cookies, _ = _signed_in()
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.status_code == 200
    assert r.json() == {"subscribed": False, "status": "none", "provider": None, "plan": None, "current_period_end": None, "cancel_at_period_end": False}


def test_status_reflects_row():
    cookies, uid = _signed_in()
    _set_sub(uid, "active")
    r = client.get("/api/billing/status", cookies=cookies)
    body = r.json()
    assert body["subscribed"] is True and body["status"] == "active"


def test_status_reflects_expired_period_end():
    # F-10: /billing/status applies the same period-end rule as is_subscribed.
    cookies, uid = _signed_in()
    _set_sub(uid, "active", current_period_end=datetime.now(timezone.utc) - timedelta(days=1))
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["subscribed"] is False
    assert r.json()["status"] == "active"


def test_status_requires_auth():
    client.cookies.clear()
    assert client.get("/api/billing/status").status_code == 401


# ---------- portal ----------


def test_portal_404_without_customer():
    cookies, _ = _signed_in()
    r = client.post("/api/billing/portal", cookies=cookies)
    assert r.status_code == 404


def test_portal_returns_url():
    cookies, uid = _signed_in()
    _set_sub(uid, "active")
    r = client.post("/api/billing/portal", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["portal_url"].startswith("https://billing.stripe.test/")
    assert _calls["portal_create"]["customer"] == "cus_test_1"


# ---------- cancel / resume (in-app, at period end) ----------


def test_cancel_sets_cancel_at_period_end_and_keeps_access():
    cookies, uid = _signed_in()
    _set_sub(uid, "active", current_period_end=datetime(2030, 1, 1, tzinfo=timezone.utc))
    r = client.post("/api/billing/cancel", cookies=cookies)
    assert r.status_code == 200
    body = r.json()
    assert body["cancel_at_period_end"] is True
    # Access continues until the period ends — still subscribed.
    assert body["subscribed"] is True
    assert body["current_period_end"].startswith("2030-01-01")
    assert _FakeSubscription.modify_calls == [("sub_test_1", {"cancel_at_period_end": True})]
    # Persisted for the account page.
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["cancel_at_period_end"] is True


def test_resume_clears_cancel_at_period_end():
    cookies, uid = _signed_in()
    _set_sub(uid, "active", current_period_end=datetime(2030, 1, 1, tzinfo=timezone.utc))
    client.post("/api/billing/cancel", cookies=cookies)
    r = client.post("/api/billing/resume", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["cancel_at_period_end"] is False
    assert r.json()["subscribed"] is True
    assert _FakeSubscription.modify_calls[-1] == ("sub_test_1", {"cancel_at_period_end": False})


def test_cancel_409_without_active_subscription():
    cookies, _ = _signed_in()
    r = client.post("/api/billing/cancel", cookies=cookies)
    assert r.status_code == 409
    assert _FakeSubscription.modify_calls == []


def test_cancel_409_for_apple_subscription():
    cookies, uid = _signed_in()
    with db.SessionLocal() as s:
        s.merge(Subscription(user_id=uid, status="active", provider="apple",
                             apple_product_id="com.road2cissp.app.premium.monthly"))
        s.commit()
    r = client.post("/api/billing/cancel", cookies=cookies)
    assert r.status_code == 409
    assert "App Store" in r.json()["detail"]
    assert _FakeSubscription.modify_calls == []


def test_cancel_502_when_stripe_fails_and_state_unchanged():
    cookies, uid = _signed_in()
    _set_sub(uid, "active", current_period_end=datetime(2030, 1, 1, tzinfo=timezone.utc))
    _FakeSubscription.modify_mode = "fail"
    r = client.post("/api/billing/cancel", cookies=cookies)
    assert r.status_code == 502
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["cancel_at_period_end"] is False


# ---------- webhook ----------


def _webhook_post(event: dict):
    import json

    return client.post(
        "/api/billing/webhook",
        content=json.dumps(event).encode(),
        headers={"stripe-signature": "t=1,v1=fake", "Content-Type": "application/json"},
    )


def test_webhook_rejects_bad_signature():
    _FakeWebhook.mode = "bad_sig"
    r = _webhook_post({"type": "checkout.session.completed", "data": {"object": {}}})
    assert r.status_code == 400


def test_webhook_checkout_completed_activates():
    cookies, uid = _signed_in()
    r = _webhook_post(
        {
            "type": "checkout.session.completed",
            "data": {"object": {"metadata": {"user_id": uid}, "subscription": "sub_test_1"}},
        }
    )
    assert r.status_code == 200
    assert r.json() == {"received": True}
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "active"
        assert row.stripe_subscription_id == "sub_test_1"
        assert row.current_period_end is not None


def test_webhook_subscription_deleted_deactivates():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    r = _webhook_post(
        {
            "type": "customer.subscription.deleted",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_test_1",
                    "status": "canceled",
                    "current_period_end": None,
                    "metadata": {"user_id": uid},
                }
            },
        }
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def test_webhook_unknown_event_acknowledged():
    r = _webhook_post({"type": "invoice.payment_succeeded", "data": {"object": {}}})
    assert r.status_code == 200
    assert r.json() == {"received": True}


def test_webhook_503_when_unconfigured():
    os.environ.pop("STRIPE_WEBHOOK_SECRET")
    r = _webhook_post({"type": "checkout.session.completed", "data": {"object": {}}})
    assert r.status_code == 503


def test_webhook_checkout_retrieve_failure_returns_5xx_then_retry_succeeds(monkeypatch):
    # F-02: a Stripe failure mid-handling must return 5xx (so Stripe
    # redelivers) — never a swallowed 200 — and the redelivery must
    # activate the user once retrieve is healthy again.
    _, uid = _signed_in()
    orig_retrieve = _FakeSubscription.retrieve
    state = {"fail": True}

    def flaky_retrieve(sub_id):
        if state["fail"]:
            raise RuntimeError("stripe down")
        return orig_retrieve(sub_id)

    monkeypatch.setattr(_FakeSubscription, "retrieve", staticmethod(flaky_retrieve))
    event = {
        "id": "evt_retry_1",
        "created": 1893456000,
        "type": "checkout.session.completed",
        "data": {"object": {"metadata": {"user_id": uid}, "subscription": "sub_test_1"}},
    }
    r = _webhook_post(event)
    assert r.status_code == 503
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid) is None
    assert billing.is_subscribed(uid) is False
    state["fail"] = False
    r = _webhook_post(event)
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"
    assert billing.is_subscribed(uid) is True


def test_webhook_db_failure_returns_5xx(monkeypatch):
    # F-02: a DB failure inside _sync_from_subscription must return 5xx.
    _, uid = _signed_in()

    def failing_sync(user_id, sub, event_created=None):
        raise RuntimeError("db down")

    monkeypatch.setattr(billing, "_sync_from_subscription", failing_sync)
    r = _webhook_post(
        {
            "id": "evt_dbfail_1",
            "created": 1893456000,
            "type": "customer.subscription.updated",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_test_1",
                    "status": "active",
                    "current_period_end": 1893456000,
                    "metadata": {"user_id": uid},
                }
            },
        }
    )
    assert r.status_code == 503


def test_webhook_stale_updated_after_deleted_stays_canceled():
    # F-06: a delayed updated(active) older than the applied
    # deleted(canceled) must not resurrect the subscription.
    _, uid = _signed_in()
    _set_sub(uid, "active")
    r = _webhook_post(
        {
            "id": "evt_del_1",
            "created": 2000000000,
            "type": "customer.subscription.deleted",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_test_1",
                    "status": "canceled",
                    "current_period_end": None,
                    "metadata": {"user_id": uid},
                }
            },
        }
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    r = _webhook_post(
        {
            "id": "evt_stale_1",
            "created": 1000000000,
            "type": "customer.subscription.updated",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_test_1",
                    "status": "active",
                    "current_period_end": 1893456000,
                    "metadata": {"user_id": uid},
                }
            },
        }
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def _subscription_event(event_id, created, etype, status, uid, sub_id="sub_test_1"):
    return {
        "id": event_id,
        "created": created,
        "type": etype,
        "data": {
            "object": {
                "id": sub_id,
                "customer": "cus_test_1",
                "status": status,
                "current_period_end": 1893456000 if status == "active" else None,
                "metadata": {"user_id": uid},
            }
        },
    }


def test_webhook_same_second_updated_after_deleted_stays_canceled():
    # Stripe `created` is whole seconds: an updated(active) generated
    # just before the deleted can carry the SAME timestamp. It must not
    # resurrect the subscription the deleted already cancelled.
    _, uid = _signed_in()
    _set_sub(uid, "active")
    r = _webhook_post(
        _subscription_event(
            "evt_del_same_sec", 2000000000,
            "customer.subscription.deleted", "canceled", uid,
        )
    )
    assert r.status_code == 200
    r = _webhook_post(
        _subscription_event(
            "evt_upd_same_sec", 2000000000,
            "customer.subscription.updated", "active", uid,
        )
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def test_webhook_same_second_updated_after_refund_stays_canceled():
    # Same-second guard, refund flavour: a full refund revokes and
    # cancels in Stripe; a same-second updated(active) snapshot must not
    # resurrect access before the deleted event lands.
    _, uid = _signed_in()
    _set_sub(uid, "active")
    event = _refund_event("evt_ref_same_sec")
    event["created"] = 2000000000
    r = _webhook_post(event)
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    r = _webhook_post(
        _subscription_event(
            "evt_upd_after_refund", 2000000000,
            "customer.subscription.updated", "active", uid,
        )
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def test_webhook_stale_event_cannot_downgrade_newer_state():
    # A delayed updated(past_due) older than the applied updated(active)
    # must not downgrade the row.
    _, uid = _signed_in()
    _set_sub(uid, "active")
    r = _webhook_post(
        _subscription_event(
            "evt_active_newer", 2000000000,
            "customer.subscription.updated", "active", uid,
        )
    )
    assert r.status_code == 200
    r = _webhook_post(
        _subscription_event(
            "evt_pastdue_stale", 1000000000,
            "customer.subscription.updated", "past_due", uid,
        )
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "active"
        assert row.past_due_since is None
    assert billing.is_subscribed(uid) is True


def test_webhook_same_second_non_terminal_sequence_still_applies():
    # The equal-timestamp guard is terminal-only: checkout.completed and
    # a subscription.updated in the same second (the normal signup
    # burst) must both apply, in arrival order.
    _, uid = _signed_in()
    r = _webhook_post(
        {
            "id": "evt_checkout_same_sec",
            "created": 2000000000,
            "type": "checkout.session.completed",
            "data": {"object": {"metadata": {"user_id": uid}, "subscription": "sub_test_1"}},
        }
    )
    assert r.status_code == 200
    event = _subscription_event(
        "evt_upd_same_sec_ok", 2000000000,
        "customer.subscription.updated", "active", uid,
    )
    event["data"]["object"]["cancel_at_period_end"] = True
    r = _webhook_post(event)
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "active"
        assert row.cancel_at_period_end is True


def test_webhook_duplicate_event_id_applied_once(monkeypatch):
    # F-06: the same event id delivered twice must apply once.
    _, uid = _signed_in()
    orig_retrieve = _FakeSubscription.retrieve
    retrieves = []

    def counting_retrieve(sub_id):
        retrieves.append(sub_id)
        return orig_retrieve(sub_id)

    monkeypatch.setattr(_FakeSubscription, "retrieve", staticmethod(counting_retrieve))
    event = {
        "id": "evt_dup_1",
        "created": 1893456000,
        "type": "checkout.session.completed",
        "data": {"object": {"metadata": {"user_id": uid}, "subscription": "sub_test_1"}},
    }
    assert _webhook_post(event).status_code == 200
    assert _webhook_post(event).status_code == 200
    assert len(retrieves) == 1
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"


def test_webhook_subscription_event_with_metadata_needs_no_existing_row():
    # F-11: with user_id on the Subscription object (subscription_data),
    # a subscription event applies without any pre-existing row — no
    # customer-ID fallback lookup needed.
    _, uid = _signed_in()
    r = _webhook_post(
        {
            "id": "evt_meta_1",
            "created": 1893456000,
            "type": "customer.subscription.updated",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_new_1",
                    "status": "active",
                    "current_period_end": 1893456000,
                    "metadata": {"user_id": uid},
                }
            },
        }
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row is not None and row.status == "active"
        assert row.stripe_subscription_id == "sub_test_1"
    assert billing.is_subscribed(uid) is True


def test_webhook_sync_copies_tag_from_subscription_metadata():
    # Phase 3 (3): a subscription event whose metadata carries a
    # ventoryn_tag records it on the account — first-touch only — even
    # when the webhook never saw the landing page.
    _, uid = _signed_in()
    r = _webhook_post(
        {
            "id": "evt_tagcopy_1",
            "created": 1893456000,
            "type": "customer.subscription.updated",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_test_1",
                    "status": "active",
                    "current_period_end": 1893456000,
                    "metadata": {"user_id": uid, "ventoryn_tag": "vtn_webhook.aaa111"},
                }
            },
        }
    )
    assert r.status_code == 200
    tag, captured = _stored_attribution(uid)
    assert tag == "vtn_webhook.aaa111"
    # The webhook carries no capture time, so none is recorded.
    assert captured is None


def test_webhook_sync_keeps_first_touch_tag():
    # Phase 3 (3): a tag already on the account is never overwritten by
    # a later subscription carrying a different tag.
    _, uid = _signed_in()
    _set_attribution(uid, "vtn_first.aaa111", datetime.now(timezone.utc))
    r = _webhook_post(
        {
            "id": "evt_tagcopy_2",
            "created": 1893456000,
            "type": "customer.subscription.updated",
            "data": {
                "object": {
                    "id": "sub_test_1",
                    "customer": "cus_test_1",
                    "status": "active",
                    "current_period_end": 1893456000,
                    "metadata": {"user_id": uid, "ventoryn_tag": "vtn_second.bbb222"},
                }
            },
        }
    )
    assert r.status_code == 200
    tag, _ = _stored_attribution(uid)
    assert tag == "vtn_first.aaa111"


# ---------- past_due grace anchor + charge.refunded ----------


def _past_due_event(uid, event_id, created, status="past_due"):
    return {
        "id": event_id,
        "created": created,
        "type": "customer.subscription.updated",
        "data": {
            "object": {
                "id": "sub_test_1",
                "customer": "cus_test_1",
                "status": status,
                "current_period_end": 1893456000,
                "metadata": {"user_id": uid},
            }
        },
    }


def test_webhook_past_due_sets_grace_anchor_once_then_clears_on_recovery():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    now = int(datetime.now(timezone.utc).timestamp())
    r = _webhook_post(_past_due_event(uid, "evt_pd_1", now))
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "past_due"
        # SQLite returns naive datetimes; treat them as UTC (same caveat as
        # billing._row_is_subscribed).
        assert row.past_due_since.replace(tzinfo=timezone.utc) == datetime.fromtimestamp(now, tz=timezone.utc)
    assert billing.is_subscribed(uid) is True  # inside the 7-day grace
    # A second updated(past_due) must NOT reset the clock.
    r = _webhook_post(_past_due_event(uid, "evt_pd_2", now + 86400))
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.past_due_since.replace(tzinfo=timezone.utc) == datetime.fromtimestamp(now, tz=timezone.utc)
    # Recovery clears the anchor.
    r = _webhook_post(_past_due_event(uid, "evt_pd_3", now + 172800, status="active"))
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "active"
        assert row.past_due_since is None


def _refund_event(event_id, **charge):
    base = {"id": "ch_test_1", "amount": 1900, "amount_refunded": 1900,
            "invoice": "in_test_1", "customer": "cus_test_1"}
    base.update(charge)
    return {
        "id": event_id,
        "created": 1893456000,
        "type": "charge.refunded",
        "data": {"object": base},
    }


def test_webhook_charge_refunded_full_revokes_and_cancels():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    event = _refund_event("evt_ref_1")
    r = _webhook_post(event)
    assert r.status_code == 200
    assert _calls["invoice_retrieve"] == "in_test_1"
    assert _FakeSubscription.cancel_calls == ["sub_test_1"]
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "canceled"
        assert row.current_period_end is not None
    assert billing.is_subscribed(uid) is False
    # Redelivery is a no-op (idempotent): no second cancel.
    r = _webhook_post(event)
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == ["sub_test_1"]


def test_webhook_charge_refunded_partial_changes_nothing():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    r = _webhook_post(_refund_event("evt_ref_partial", amount_refunded=1000))
    assert r.status_code == 200
    assert "invoice_retrieve" not in _calls
    assert _FakeSubscription.cancel_calls == []
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"
    assert billing.is_subscribed(uid) is True


def test_webhook_charge_refunded_without_invoice_changes_nothing():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    r = _webhook_post(_refund_event("evt_ref_noinv", invoice=None))
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == []
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"


def test_webhook_charge_refunded_does_not_revoke_a_resubscription():
    # The learner resubscribed (new subscription id) after the old one was
    # refunded: the refund for the OLD subscription must not touch the new one.
    _, uid = _signed_in()
    _set_sub(uid, "active", sub_id="sub_new_1")
    r = _webhook_post(_refund_event("evt_ref_old"))
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == []
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "active"
        assert row.stripe_subscription_id == "sub_new_1"
    assert billing.is_subscribed(uid) is True


def test_webhook_charge_refunded_already_canceled_in_stripe_still_revokes():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _FakeSubscription.cancel_mode = "already_canceled"
    r = _webhook_post(_refund_event("evt_ref_ac"))
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def test_webhook_charge_refunded_stripe_cancel_failure_returns_503():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _FakeSubscription.cancel_mode = "fail"
    r = _webhook_post(_refund_event("evt_ref_fail"))
    assert r.status_code == 503
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"  # nothing changed
    assert billing.is_subscribed(uid) is True


# ---------- GET /billing/price (single source of truth) ----------

class _FakePrice:
    retrieve_calls = []

    @staticmethod
    def retrieve(price_id):
        _FakePrice.retrieve_calls.append(price_id)
        return {"unit_amount": 1900, "currency": "usd", "recurring": {"interval": "month"}}


fake_stripe.Price = _FakePrice


def test_format_price_compact():
    assert billing._format_price(1900, "usd") == "$19"
    assert billing._format_price(999, "usd") == "$9.99"
    assert billing._format_price(1900, "eur") == "€19"
    assert billing._format_price(None, "usd") == ""


def test_price_falls_back_without_stripe_key():
    os.environ.pop("STRIPE_SECRET_KEY")
    r = client.get("/api/billing/price")
    assert r.status_code == 200
    body = r.json()
    assert body["configured"] is False
    assert body["display"] == "$29"  # page still renders a price


def test_price_reads_live_stripe_when_configured():
    r = client.get("/api/billing/price")
    assert r.status_code == 200
    body = r.json()
    assert body == {
        "configured": True,
        "unit_amount": 1900,
        "currency": "usd",
        "interval": "month",
        "display": "$19",
    }
    assert "price_fake" in _FakePrice.retrieve_calls


def test_price_is_public_no_auth():
    client.cookies.clear()
    assert client.get("/api/billing/price").status_code == 200


# ---------- GET /billing/plans (monthly + annual) ----------


def test_plans_annual_unconfigured_without_price_id():
    r = client.get("/api/billing/plans")
    assert r.status_code == 200
    body = r.json()
    assert body["monthly"]["configured"] is True
    # The $250/yr price is decided but not created in Stripe yet:
    # display shows the intended price, configured stays False.
    assert body["annual"] == {"configured": False, "display": "$250", "interval": "year"}


def test_plans_returns_annual_live_price_when_configured(monkeypatch):
    monkeypatch.setenv("STRIPE_PRICE_ID_ANNUAL", "price_annual_fake")
    orig_retrieve = _FakePrice.retrieve

    def retrieve(price_id):
        if price_id == "price_annual_fake":
            return {"unit_amount": 25000, "currency": "usd", "recurring": {"interval": "year"}}
        return orig_retrieve(price_id)

    monkeypatch.setattr(_FakePrice, "retrieve", staticmethod(retrieve))
    r = client.get("/api/billing/plans")
    assert r.status_code == 200
    body = r.json()
    assert body["annual"] == {
        "configured": True,
        "unit_amount": 25000,
        "currency": "usd",
        "interval": "year",
        "display": "$250",
    }
    assert body["monthly"]["interval"] == "month"


def test_plans_is_public_no_auth():
    client.cookies.clear()
    assert client.get("/api/billing/plans").status_code == 200


# ---------- checkout plan selection ----------


def test_checkout_annual_uses_annual_price_id(monkeypatch):
    monkeypatch.setenv("STRIPE_PRICE_ID_ANNUAL", "price_annual_fake")
    cookies, uid = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies, json={"plan": "annual"})
    assert r.status_code == 200
    assert r.json()["checkout_url"].startswith("https://checkout.stripe.test/")
    assert _calls["checkout_create"]["line_items"] == [{"price": "price_annual_fake", "quantity": 1}]
    assert _calls["checkout_create"]["idempotency_key"] == f"checkout:{uid}:annual:price_annual_fake:v2"


def test_checkout_annual_503_without_annual_price_id():
    cookies, _ = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies, json={"plan": "annual"})
    assert r.status_code == 503
    assert "STRIPE_PRICE_ID_ANNUAL" in r.json()["detail"]


def test_checkout_rejects_unknown_plan():
    cookies, _ = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies, json={"plan": "weekly"})
    assert r.status_code == 400


def test_checkout_still_defaults_to_monthly_without_plan():
    cookies, _ = _signed_in()
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert _calls["checkout_create"]["line_items"] == [{"price": "price_fake", "quantity": 1}]


# ---- stripe-python >= 15: API objects are NOT dicts ----
# The fakes above return plain dicts, which is how a crash on the live
# library (stripe 16: "'get' is a dict method, but a Price is not a dict")
# slipped through: /billing/price always fell back to $19 and the webhook
# could not read its own event. _NotADict behaves like the real objects:
# item access and to_dict(), but no .get(), and not a dict subclass.


class _NotADict:
    def __init__(self, data):
        self._data = data

    def __getitem__(self, key):
        return self._data[key]

    def __getattr__(self, name):
        if name == "get":
            raise AttributeError("'get' is a dict method, but a StripeObject is not a dict.")
        try:
            return self._data[name]
        except KeyError as exc:
            raise AttributeError(name) from exc

    def to_dict(self):
        import copy

        return copy.deepcopy(self._data)


def test_price_reads_a_non_dict_stripe_object(monkeypatch):
    monkeypatch.setattr(
        _FakePrice,
        "retrieve",
        staticmethod(lambda price_id: _NotADict({"unit_amount": 2900, "currency": "usd", "recurring": {"interval": "month"}})),
    )
    body = client.get("/api/billing/price").json()
    assert body["configured"] is True
    assert body["unit_amount"] == 2900
    assert body["display"] == "$29"


def test_webhook_reads_a_non_dict_event_and_subscription(monkeypatch):
    """Real construct_event / Subscription.retrieve return objects, not dicts.
    The period end may live only on the subscription items (Stripe API
    2025-03-31+)."""
    import json

    _, uid = _signed_in()
    monkeypatch.setattr(
        _FakeWebhook,
        "construct_event",
        staticmethod(lambda payload, sig, secret: _NotADict(json.loads(payload.decode()))),
    )
    monkeypatch.setattr(
        _FakeSubscription,
        "retrieve",
        staticmethod(
            lambda sub_id: _NotADict(
                {
                    "id": sub_id,
                    "customer": "cus_test_1",
                    "status": "active",
                    "metadata": {},
                    "items": {"data": [{"current_period_end": 1893456000}]},
                }
            )
        ),
    )
    r = _webhook_post(
        {
            "id": "evt_notadict_1",
            "type": "checkout.session.completed",
            "data": {"object": {"metadata": {"user_id": uid}, "subscription": "sub_test_1"}},
        }
    )
    assert r.status_code == 200
    with db.SessionLocal() as s:
        row = s.get(Subscription, uid)
        assert row.status == "active"
        end = row.current_period_end
        assert end is not None
        assert (end if end.tzinfo else end.replace(tzinfo=timezone.utc)).year == 2030
    assert billing.is_subscribed(uid) is True


def test_refund_finds_the_subscription_on_newer_invoices(monkeypatch):
    """Stripe API 2025-03-31+ moved invoice.subscription under
    invoice.parent.subscription_details.subscription."""
    _, uid = _signed_in()
    _set_sub(uid, "active")
    monkeypatch.setattr(
        _FakeInvoice,
        "retrieve",
        staticmethod(
            lambda invoice_id: _NotADict(
                {"id": invoice_id, "parent": {"subscription_details": {"subscription": "sub_test_1"}}}
            )
        ),
    )
    r = _webhook_post(_refund_event("evt_ref_parent_1"))
    assert r.status_code == 200
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def test_plain_and_period_end_helpers():
    assert billing._plain({"a": 1}) == {"a": 1}
    assert billing._plain(None) is None
    assert billing._plain(_NotADict({"a": {"b": 2}})) == {"a": {"b": 2}}
    assert billing._period_end({"current_period_end": 5}) == 5
    assert billing._period_end({"items": {"data": [{"current_period_end": 3}, {"current_period_end": 9}]}}) == 9
    assert billing._period_end({}) is None

# ---------- manual grants ----------


def _grant(uid, note="Enrolled in person"):
    from db_models import ManualGrant

    with db.SessionLocal() as s:
        s.add(ManualGrant(user_id=uid, note=note))
        s.commit()


def test_manual_grant_counts_as_subscribed():
    _, uid = _signed_in()
    assert billing.is_subscribed(uid) is False
    _grant(uid)
    assert billing.is_subscribed(uid) is True
    assert billing.has_active_manual_grant(uid) is True


def test_revoked_manual_grant_grants_nothing():
    from datetime import datetime, timezone

    from db_models import ManualGrant

    _, uid = _signed_in()
    _grant(uid)
    with db.SessionLocal() as s:
        row = s.get(ManualGrant, uid)
        row.revoked_at = datetime.now(timezone.utc)
        s.commit()
    assert billing.is_subscribed(uid) is False
    assert billing.has_active_manual_grant(uid) is False


def test_manual_grant_status_is_manual_not_stripe():
    cookies, uid = _signed_in()
    _grant(uid)
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["subscribed"] is True
    assert r.json()["status"] == "manual"
    # Stripe state still wins when present: an active Stripe row reports "active".
    _set_sub(uid, "active")
    r = client.get("/api/billing/status", cookies=cookies)
    assert r.json()["status"] == "active"


def test_manual_grantee_can_still_check_out():
    # A manual enrollee may convert to a real Stripe subscription — the
    # grant is no reason to block checkout with a 409.
    cookies, uid = _signed_in()
    _grant(uid)
    r = client.post("/api/billing/checkout", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["checkout_url"].startswith("https://checkout.stripe.test/")


# ---------- refund.* + charge.dispute.* (2026-12-30) ----------

class _FakeCharge:
    charge = {}

    @staticmethod
    def retrieve(charge_id):
        _calls["charge_retrieve"] = charge_id
        return dict(_FakeCharge.charge)


fake_stripe.Charge = _FakeCharge


def _refund_obj_event(event_id, etype="refund.created", status="succeeded",
                      created=1893456000, **refund):
    base = {"id": "re_test_1", "charge": "ch_test_1",
            "payment_intent": "pi_test_1", "amount": 1900, "status": status}
    base.update(refund)
    return {"id": event_id, "created": created, "type": etype,
            "data": {"object": base}}


def _set_fake_charge(**charge):
    base = {"id": "ch_test_1", "amount": 1900, "amount_refunded": 1900,
            "invoice": "in_test_1", "customer": "cus_test_1",
            "payment_intent": "pi_test_1"}
    base.update(charge)
    _FakeCharge.charge = base


def test_webhook_refund_created_succeeded_full_revokes():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge()
    r = _webhook_post(_refund_obj_event("evt_re_1"))
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == ["sub_test_1"]
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "canceled"
    assert billing.is_subscribed(uid) is False


def test_webhook_refund_updated_succeeded_partial_changes_nothing():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge(amount_refunded=1000)
    r = _webhook_post(_refund_obj_event("evt_re_2", etype="refund.updated",
                                        amount=1000))
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == []
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"


def test_webhook_refund_pending_and_failed_change_nothing():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge()
    r = _webhook_post(_refund_obj_event("evt_re_3", status="pending"))
    assert r.status_code == 200
    r = _webhook_post(_refund_obj_event("evt_re_4", etype="refund.failed",
                                        status="failed"))
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == []
    with db.SessionLocal() as s:
        assert s.get(Subscription, uid).status == "active"
    assert billing.is_subscribed(uid) is True


def _dispute_event(event_id, etype="charge.dispute.created",
                   status="needs_response", created=1893456000, **dispute):
    base = {"id": "dp_test_1", "charge": "ch_test_1",
            "payment_intent": "pi_test_1", "amount": 1900,
            "status": status, "reason": "fraudulent"}
    base.update(dispute)
    return {"id": event_id, "created": created, "type": etype,
            "data": {"object": base}}


def _row_status(uid):
    with db.SessionLocal() as s:
        return s.get(Subscription, uid).status


def test_webhook_dispute_created_suspends_and_updated_active_does_not_resurrect():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge(amount_refunded=0)
    event = _dispute_event("evt_dp_1")
    r = _webhook_post(event)
    assert r.status_code == 200
    assert _row_status(uid) == "disputed"
    assert billing.is_subscribed(uid) is False
    assert _FakeSubscription.cancel_calls == []  # not cancelled while open
    # Redelivery idempotent.
    r = _webhook_post(event)
    assert r.status_code == 200
    assert _row_status(uid) == "disputed"
    # Routine subscription.updated(active) must not resurrect.
    r = _webhook_post(_past_due_event(uid, "evt_dp_upd", 1893456100,
                                      status="active"))
    assert r.status_code == 200
    assert _row_status(uid) == "disputed"
    assert billing.is_subscribed(uid) is False


def test_webhook_dispute_closed_won_restores():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge(amount_refunded=0)
    _webhook_post(_dispute_event("evt_dp_2a"))
    assert _row_status(uid) == "disputed"
    r = _webhook_post(_dispute_event("evt_dp_2b", etype="charge.dispute.closed",
                                     status="won", created=1893457000))
    assert r.status_code == 200
    assert _row_status(uid) == "active"
    assert billing.is_subscribed(uid) is True
    # Out-of-order dispute.created (earlier) must not re-suspend.
    r = _webhook_post(_dispute_event("evt_dp_2c", created=1893456000))
    assert r.status_code == 200
    assert _row_status(uid) == "active"


def test_webhook_dispute_closed_lost_revokes_and_cancels():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge(amount_refunded=0)
    _webhook_post(_dispute_event("evt_dp_3a"))
    r = _webhook_post(_dispute_event("evt_dp_3b", etype="charge.dispute.closed",
                                     status="lost", created=1893457000))
    assert r.status_code == 200
    assert _FakeSubscription.cancel_calls == ["sub_test_1"]
    assert _row_status(uid) == "canceled"
    assert billing.is_subscribed(uid) is False
    # A later won (should not happen) does not resurrect a canceled row.
    r = _webhook_post(_dispute_event("evt_dp_3c", etype="charge.dispute.closed",
                                     status="won", created=1893458000))
    assert r.status_code == 200
    assert _row_status(uid) == "canceled"


def test_webhook_dispute_funds_events_change_nothing():
    _, uid = _signed_in()
    _set_sub(uid, "active")
    _set_fake_charge(amount_refunded=0)
    for i, etype in enumerate(("charge.dispute.funds_withdrawn",
                               "charge.dispute.funds_reinstated")):
        r = _webhook_post(_dispute_event(f"evt_dp_f{i}", etype=etype))
        assert r.status_code == 200
    assert _row_status(uid) == "active"
    assert billing.is_subscribed(uid) is True


def test_webhook_dispute_cram_kit_suspend_restore_lost():
    import cram_kit
    from db_models import CramKitPurchase

    _, uid = _signed_in()
    with db.SessionLocal() as s:
        s.add(CramKitPurchase(user_id=uid, stripe_session_id="cs_kit_1",
                              stripe_payment_intent_id="pi_kit_1",
                              amount_total=999, currency="usd",
                              status="paid"))
        s.commit()
    assert cram_kit.owns_kit(uid) is True
    _set_fake_charge(invoice=None, payment_intent="pi_kit_1",
                     amount=999, amount_refunded=0,
                     metadata={"product": "cram_kit", "user_id": uid})
    r = _webhook_post(_dispute_event("evt_dp_k1", payment_intent="pi_kit_1",
                                     amount=999))
    assert r.status_code == 200
    assert cram_kit.owns_kit(uid) is False
    r = _webhook_post(_dispute_event("evt_dp_k2", etype="charge.dispute.closed",
                                     status="won", created=1893457000,
                                     payment_intent="pi_kit_1", amount=999))
    assert r.status_code == 200
    assert cram_kit.owns_kit(uid) is True
    _webhook_post(_dispute_event("evt_dp_k3", created=1893458000,
                                 payment_intent="pi_kit_1", amount=999))
    r = _webhook_post(_dispute_event("evt_dp_k4", etype="charge.dispute.closed",
                                     status="lost", created=1893459000,
                                     payment_intent="pi_kit_1", amount=999))
    assert r.status_code == 200
    assert cram_kit.owns_kit(uid) is False
    with db.SessionLocal() as s:
        row = s.query(CramKitPurchase).first()
        assert row.status == "refunded"
