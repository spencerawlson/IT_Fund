"""Tests for the CISSP Exam Cram Kit store (backend/cram_kit.py +
backend/cram_kit_pdf.py). Stripe is fully mocked — no network. Kit
content is a small monkeypatched fixture: the real content lives in
cram_kit_content.py and is not needed to prove the store mechanics."""
import json
import os
import re
import sys
import types
import zlib
from pathlib import Path

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

# ---- fake stripe module (installed per-test, see setup_function) ----
fake_stripe = types.ModuleType("stripe")
fake_stripe.api_key = None
_calls = {}


class _FakeCheckoutSession:
    @staticmethod
    def create(**kwargs):
        _calls["checkout_create"] = kwargs
        return types.SimpleNamespace(url="https://checkout.stripe.test/s/kit", id="cs_kit_1")


class _FakePrice:
    @staticmethod
    def retrieve(price_id):
        _calls["price_retrieve"] = price_id
        # A one-time Price: no `recurring` block.
        return {"unit_amount": 999, "currency": "usd", "recurring": None}


class _FakeWebhook:
    @staticmethod
    def construct_event(payload, sig, secret):
        _calls["webhook_secret"] = secret
        return json.loads(payload.decode())


class _FakeInvoice:
    @staticmethod
    def retrieve(invoice_id):  # pragma: no cover - non-kit refund path
        return {"id": invoice_id, "subscription": None}


fake_stripe.checkout = types.SimpleNamespace(Session=_FakeCheckoutSession)
fake_stripe.Price = _FakePrice
fake_stripe.Webhook = _FakeWebhook
fake_stripe.Invoice = _FakeInvoice

from fastapi.testclient import TestClient  # noqa: E402

import cram_kit  # noqa: E402
import cram_kit_pdf  # noqa: E402
import db  # noqa: E402
import main  # noqa: E402
from auth.identity import OAuthIdentity, upsert_identity  # noqa: E402
from auth.sessions import COOKIE_NAME, create_session  # noqa: E402
from db_models import CramKitPurchase  # noqa: E402

client = TestClient(main.app)

KEYS = {
    "STRIPE_SECRET_KEY": "sk_test_fake",
    "STRIPE_WEBHOOK_SECRET": "whsec_fake",
    "STRIPE_PRICE_ID_CRAM_KIT": "price_kit_fake",
}

_prev_stripe = None


def setup_function():
    global _prev_stripe
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    client.cookies.clear()
    _calls.clear()
    cram_kit._pdf_cache.clear()
    # Install our fake here, not at import: billing resolves stripe
    # lazily and test_billing.py installs its own fake at import time —
    # whichever module is collected last would win. Teardown restores
    # whatever was there so the other file's tests keep their fake
    # (same pattern as test_account.py).
    _prev_stripe = sys.modules.get("stripe")
    sys.modules["stripe"] = fake_stripe
    for k, v in KEYS.items():
        os.environ[k] = v
    os.environ.pop("BILLING_OWNER_EMAILS", None)


def teardown_function():
    if _prev_stripe is not None:
        sys.modules["stripe"] = _prev_stripe
    for k in KEYS:
        os.environ.pop(k, None)
    os.environ.pop("BILLING_OWNER_EMAILS", None)


def _signed_in(sub="u1", email="u1@example.com"):
    with db.SessionLocal() as s:
        user = upsert_identity(s, OAuthIdentity("google", sub, email, True, "U"))
        raw = create_session(s, user.id)
        s.commit()
        uid = user.id
    return {COOKIE_NAME: raw}, uid


def _kit_content():
    section = {
        "id": "domains",
        "title": "Sécurité — les 8 domaines",
        "intro": "Résumé rapide : où concentrer la révision.",
        "blocks": [
            {"type": "paragraph",
             "text": "La **gestion des risques** d'abord : ¿cuál es el riesgo? "
                     "Le cœur du kit — chiffrement, contrôle d'accès et gouvernance."},
            {"type": "bullets", "items": ["Domaine 1 : gouvernance", "Domaine 2 : actifs"]},
            {"type": "table",
             "headers": ["Domaine", "Poids"],
             "rows": [["Sécurité et gestion des risques", "16%"],
                      ["Architecture et ingénierie de sécurité", "13%"]],
             "col_widths": [0.75, 0.25]},
            {"type": "checklist",
             "items": [{"label": "Relire les formules", "detail": "ALE = SLE × ARO"},
                       {"label": "Dormir", "detail": None}]},
            {"type": "flashcards",
             "cards": [{"front": "Qu'est-ce que le SLE ?",
                        "back": "Single Loss Expectancy : perte d'un incident."}]},
            {"type": "mystery-block", "text": "must be skipped, not crash"},
        ],
    }
    return {
        lang: {"title": "CISSP Exam Cram Kit", "subtitle": "Révision express",
               "sections": [section]}
        for lang in ("en", "fr", "es")
    }


def _install_content(monkeypatch):
    module = types.ModuleType("cram_kit_content")
    module.KIT_CONTENT = _kit_content()
    module.CONTENT_VERSION = "test-v1"
    monkeypatch.setitem(sys.modules, "cram_kit_content", module)
    return module


def _webhook(event):
    return client.post(
        "/api/billing/webhook",
        content=json.dumps(event).encode(),
        headers={"stripe-signature": "t=1,v1=fake"},
    )


def _checkout_completed(uid, session_id="cs_kit_1", pi="pi_kit_1", **overrides):
    obj = {
        "id": session_id,
        "mode": "payment",
        "payment_status": "paid",
        "payment_intent": pi,
        "amount_total": 999,
        "currency": "usd",
        "metadata": {"user_id": uid, "product": "cram_kit"},
    }
    obj.update(overrides)
    return {"id": "evt_kit_1", "type": "checkout.session.completed",
            "created": 1766700000, "data": {"object": obj}}


def _charge_refunded(pi="pi_kit_1", amount=999, refunded=999, metadata=None):
    return {"id": "evt_refund_1", "type": "charge.refunded", "created": 1766703600,
            "data": {"object": {"id": "ch_kit_1", "payment_intent": pi,
                                "amount": amount, "amount_refunded": refunded,
                                "invoice": None, "metadata": metadata or {}}}}


def _purchases():
    with db.SessionLocal() as s:
        return [(r.user_id, r.stripe_session_id, r.status)
                for r in s.query(CramKitPurchase).all()]


# ---------- public price / unconfigured ----------


def test_price_unconfigured_fallback():
    os.environ.pop("STRIPE_PRICE_ID_CRAM_KIT")
    client.cookies.clear()
    r = client.get("/api/billing/cram-kit")  # public, no auth
    assert r.status_code == 200
    body = r.json()
    assert body["configured"] is False
    assert body["display"] == "$9.99"
    assert body["unit_amount"] == 999
    assert body["currency"] == "usd"
    assert body["interval"] == "one-time"


def test_price_reads_live_one_time_price():
    r = client.get("/api/billing/cram-kit")
    assert r.status_code == 200
    assert r.json() == {"configured": True, "unit_amount": 999, "currency": "usd",
                        "interval": "one-time", "display": "$9.99"}
    assert _calls["price_retrieve"] == "price_kit_fake"


def test_checkout_503_when_kit_unconfigured():
    cookies, _ = _signed_in()
    os.environ.pop("STRIPE_PRICE_ID_CRAM_KIT")
    r = client.post("/api/billing/cram-kit/checkout", cookies=cookies)
    assert r.status_code == 503
    assert "STRIPE_PRICE_ID_CRAM_KIT" in r.json()["detail"]
    assert "checkout_create" not in _calls


def test_status_reports_unconfigured_and_not_owned():
    cookies, _ = _signed_in()
    os.environ.pop("STRIPE_PRICE_ID_CRAM_KIT")
    r = client.get("/api/billing/cram-kit/status", cookies=cookies)
    assert r.status_code == 200
    assert r.json() == {"owned": False, "configured": False}


# ---------- checkout ----------


def test_checkout_requires_auth():
    client.cookies.clear()
    assert client.post("/api/billing/cram-kit/checkout").status_code == 401
    assert client.get("/api/billing/cram-kit/status").status_code == 401
    assert client.get("/api/billing/cram-kit/download/en").status_code == 401


def test_checkout_creates_payment_session():
    cookies, uid = _signed_in()
    r = client.post("/api/billing/cram-kit/checkout", cookies=cookies)
    assert r.status_code == 200
    assert r.json()["checkout_url"] == "https://checkout.stripe.test/s/kit"
    call = _calls["checkout_create"]
    assert call["mode"] == "payment"
    assert call["line_items"] == [{"price": "price_kit_fake", "quantity": 1}]
    assert call["success_url"].endswith("/cram-kit?purchase=success")
    assert call["cancel_url"].endswith("/cram-kit")
    assert call["metadata"]["user_id"] == uid
    assert call["metadata"]["product"] == "cram_kit"
    assert call["payment_intent_data"]["metadata"] == call["metadata"]
    assert call["managed_payments"] == {"enabled": False}
    assert call["idempotency_key"] == f"cram-kit:{uid}:price_kit_fake"
    # No purchase is recorded client-side: only the webhook grants access.
    assert _purchases() == []
    assert client.get("/api/billing/cram-kit/status", cookies=cookies).json()["owned"] is False


def test_checkout_passes_attribution_tag():
    cookies, uid = _signed_in()
    r = client.post("/api/billing/cram-kit/checkout", cookies=cookies,
                    content=json.dumps({"attribution_tag": "vtn_abc123"}).encode())
    assert r.status_code == 200
    assert _calls["checkout_create"]["metadata"]["ventoryn_tag"] == "vtn_abc123"


def test_checkout_409_when_already_owned():
    cookies, uid = _signed_in()
    assert _webhook(_checkout_completed(uid)).status_code == 200
    r = client.post("/api/billing/cram-kit/checkout", cookies=cookies)
    assert r.status_code == 409
    assert "already own" in r.json()["detail"]
    assert "checkout_create" not in _calls


# ---------- webhook fulfillment ----------


def test_webhook_records_purchase_idempotently():
    cookies, uid = _signed_in()
    assert _webhook(_checkout_completed(uid)).status_code == 200
    assert _webhook(_checkout_completed(uid)).status_code == 200  # redelivery
    assert _purchases() == [(uid, "cs_kit_1", "paid")]
    r = client.get("/api/billing/cram-kit/status", cookies=cookies)
    assert r.json() == {"owned": True, "configured": True}


def test_webhook_ignores_non_kit_and_unpaid_sessions():
    _, uid = _signed_in()
    # Subscription-shaped session (no product metadata, no subscription
    # id to sync): acknowledged, no kit row.
    event = _checkout_completed(uid, metadata={"user_id": uid})
    assert _webhook(event).status_code == 200
    # Kit session that has not actually been paid: no grant.
    event = _checkout_completed(uid, payment_status="unpaid")
    assert _webhook(event).status_code == 200
    assert _purchases() == []


def test_full_refund_revokes_and_redelivery_does_not_resurrect(monkeypatch):
    cookies, uid = _signed_in()
    _install_content(monkeypatch)
    assert _webhook(_checkout_completed(uid)).status_code == 200
    assert client.get("/api/billing/cram-kit/download/en", cookies=cookies).status_code == 200
    assert _webhook(_charge_refunded()).status_code == 200
    assert _purchases() == [(uid, "cs_kit_1", "refunded")]
    assert client.get("/api/billing/cram-kit/download/en", cookies=cookies).status_code == 403
    # A late redelivery of the checkout event must not flip it back.
    assert _webhook(_checkout_completed(uid)).status_code == 200
    assert _purchases() == [(uid, "cs_kit_1", "refunded")]


def test_partial_refund_changes_nothing():
    cookies, uid = _signed_in()
    assert _webhook(_checkout_completed(uid)).status_code == 200
    assert _webhook(_charge_refunded(refunded=100)).status_code == 200
    assert _purchases() == [(uid, "cs_kit_1", "paid")]
    assert client.get("/api/billing/cram-kit/status", cookies=cookies).json()["owned"] is True


def test_refund_before_checkout_recorded_asks_stripe_to_retry():
    _signed_in()
    # Out-of-order delivery: full kit refund, no purchase row yet.
    r = _webhook(_charge_refunded(metadata={"product": "cram_kit"}))
    assert r.status_code == 503


# ---------- download gate ----------


def test_download_403_before_purchase_200_after(monkeypatch):
    cookies, uid = _signed_in()
    _install_content(monkeypatch)
    r = client.get("/api/billing/cram-kit/download/fr", cookies=cookies)
    assert r.status_code == 403
    assert _webhook(_checkout_completed(uid)).status_code == 200
    r = client.get("/api/billing/cram-kit/download/fr", cookies=cookies)
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("application/pdf")
    assert "road2cissp-cissp-cram-kit-fr.pdf" in r.headers["content-disposition"]
    assert r.content.startswith(b"%PDF-")
    # Bare (non-/api) prefix works too, and the cache serves the same bytes.
    r2 = client.get("/billing/cram-kit/download/fr", cookies=cookies)
    assert r2.status_code == 200 and r2.content == r.content


def test_download_unknown_language_404(monkeypatch):
    cookies, uid = _signed_in()
    _install_content(monkeypatch)
    assert _webhook(_checkout_completed(uid)).status_code == 200
    assert client.get("/api/billing/cram-kit/download/de", cookies=cookies).status_code == 404


def test_owner_email_bypasses_purchase(monkeypatch):
    monkeypatch.setenv("BILLING_OWNER_EMAILS", "owner@example.com")
    cookies, _ = _signed_in(sub="owner1", email="Owner@Example.com")
    _install_content(monkeypatch)
    assert client.get("/api/billing/cram-kit/status", cookies=cookies).json()["owned"] is True
    r = client.get("/api/billing/cram-kit/download/es", cookies=cookies)
    assert r.status_code == 200 and r.content.startswith(b"%PDF-")
    # ...and the owner is never sent to checkout.
    assert client.post("/api/billing/cram-kit/checkout", cookies=cookies).status_code == 409


# ---------- PDF writer ----------


def _pdf_text(pdf: bytes) -> str:
    """All drawn text, decoded from the (compressed) content streams."""
    chunks = []
    for m in re.finditer(rb"stream\n(.*?)\nendstream", pdf, re.S):
        try:
            chunks.append(zlib.decompress(m.group(1)))
        except zlib.error:
            pass
    raw = b"\n".join(chunks)
    texts = []
    for m in re.finditer(rb"\((?:\\.|[^\\()])*\) Tj", raw):
        body = m.group(0)[1:-4]
        body = re.sub(rb"\\([0-7]{3})", lambda mm: bytes([int(mm.group(1), 8)]), body)
        body = body.replace(b"\\(", b"(").replace(b"\\)", b")").replace(b"\\\\", b"\\")
        texts.append(body.decode("cp1252"))
    return re.sub(r"\s+", " ", " ".join(texts))


def test_pdf_structure_xref_and_accents():
    pdf = cram_kit_pdf.render_kit_pdf(_kit_content()["fr"], "fr", "test-v1")
    assert pdf.startswith(b"%PDF-1.4")
    assert pdf.rstrip().endswith(b"%%EOF")
    # startxref points at the xref table, and every xref offset points
    # at its object header.
    xref_at = int(re.search(rb"startxref\n(\d+)", pdf).group(1))
    assert pdf[xref_at:xref_at + 4] == b"xref"
    entries = re.findall(rb"^(\d{10}) 00000 n ", pdf[xref_at:], re.M)
    assert entries
    for num, off in enumerate(entries, start=1):
        assert pdf[int(off):].startswith(b"%d 0 obj" % num)
    text = _pdf_text(pdf)
    for expected in ("Sécurité", "cœur", "¿cuál", "riesgo?", "Sommaire",
                     "Road to CISSP — CISSP Exam Cram Kit", "Page 3 sur",
                     "Qu'est-ce que le SLE ?", "ALE = SLE × ARO", "16%"):
        assert expected in text, expected
    assert "mystery" not in text  # unknown block skipped
    # Cover + contents + section page.
    assert len(re.findall(rb"/Type /Page[^s]", pdf)) >= 3


def test_pdf_wrapping_never_overflows():
    long_text = ("sécurité " * 60) + "supercalifragilisticexpialidocious" * 3
    lines = cram_kit_pdf.wrap_spans(cram_kit_pdf._spans(long_text), 10.5,
                                    cram_kit_pdf.CONTENT_W)
    assert len(lines) > 3
    for line in lines:
        width = sum(cram_kit_pdf.text_width(t, f, 10.5) for t, f in line)
        assert width <= cram_kit_pdf.CONTENT_W + 0.01


def test_pdf_multi_page_table_and_determinism():
    rows = [[f"Domaine {i} — sécurité et gestion des risques", f"{i}%"]
            for i in range(1, 80)]
    content = {"title": "CISSP Exam Cram Kit", "subtitle": "x", "sections": [
        {"id": "big", "title": "Grand tableau", "intro": None, "blocks": [
            {"type": "table", "headers": ["Domaine", "Poids"], "rows": rows,
             "col_widths": [0.8, 0.2]}]}]}
    pdf1 = cram_kit_pdf.render_kit_pdf(content, "fr", "v1")
    pdf2 = cram_kit_pdf.render_kit_pdf(content, "fr", "v1")
    assert pdf1 == pdf2  # deterministic bytes (cache correctness)
    assert len(re.findall(rb"/Type /Page[^s]", pdf1)) >= 4  # flowed pages
    text = _pdf_text(pdf1)
    assert text.count("Domaine") >= 80  # header repeats + every row drawn


def test_pdf_normalizes_non_winansi():
    assert cram_kit_pdf._normalize("a → b ≥ c ✓ ☐") == "a -> b >= c Yes [ ]"
    assert cram_kit_pdf._normalize("cœur — «sécurité» €") == "cœur — «sécurité» €"
