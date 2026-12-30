"""CISSP Exam Cram Kit store: one-time $9.99 USD PDF download.

A single purchase (not a subscription) unlocks the kit PDF in EN/FR/ES.
Purchase state lives in `cram_kit_purchases` and is written ONLY by the
Stripe webhook (billing.py delegates the two relevant event types here)
— client input is never trusted for the download gate, exactly like
subscription state in billing.py.

Env vars (never hardcoded):
  STRIPE_PRICE_ID_CRAM_KIT — the $9.99 USD one-time Price id (price_...).
  Until it is set, the kit shows as not configured and checkout refuses
  with a 503 — subscriptions are unaffected (same pattern as the annual
  tier's STRIPE_PRICE_ID_ANNUAL).
  Plus the shared billing vars: STRIPE_SECRET_KEY, BILLING_APP_URL,
  BILLING_OWNER_EMAILS (owners download without buying, never billed).

Endpoints (mounted bare and under /api like every other router):
  GET  /billing/cram-kit               public price/configured shape
  POST /billing/cram-kit/checkout      auth; {checkout_url} or 409 owned
  GET  /billing/cram-kit/status        auth; {owned, configured}
  GET  /billing/cram-kit/download/{lang}  auth; PDF bytes, 403 unless owned

Refund policy mirrors subscriptions: a FULL refund revokes access
(status -> "refunded", download gate closes); a partial refund changes
nothing automatically.
"""
from __future__ import annotations

import logging
import os
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status

import billing
import db
from auth.deps import require_user_id
from cram_kit_pdf import render_kit_pdf
from db_models import CramKitPurchase, User

log = logging.getLogger("cram_kit")

router = APIRouter(prefix="/billing", tags=["cram-kit"])

PRODUCT = "cram_kit"
LANGS = ("en", "fr", "es")

#: Shown when the live Stripe price can't be read (local dev / kit not
#: configured yet). unit_amount/currency ride along so the public shape
#: is identical configured or not — the frontend never branches on
#: missing keys.
PRICE_FALLBACK = {
    "configured": False,
    "display": "$9.99",
    "unit_amount": 999,
    "currency": "usd",
    "interval": "one-time",
}

NOT_CONFIGURED = (
    "The Cram Kit is not configured yet. "
    "Set STRIPE_PRICE_ID_CRAM_KIT to enable it."
)

# Generated PDFs, keyed by (lang, content version). Rendering is
# deterministic and the content only changes with a deploy, so an
# in-process cache is exact — no TTL, no invalidation path to get wrong.
_pdf_cache: dict[tuple[str, str], bytes] = {}


def _price_id() -> str | None:
    return os.environ.get("STRIPE_PRICE_ID_CRAM_KIT") or None


def _configured() -> bool:
    """Env-level configured check for /status (a local read — it must not
    depend on Stripe being reachable, like billing's /status). The
    public price endpoint does the live read via billing._read_price."""
    return bool(os.environ.get("STRIPE_SECRET_KEY") and _price_id())


def has_paid_purchase(user_id: str) -> bool:
    """True when a paid (not refunded) kit purchase exists. Never raises
    — a DB failure fails closed, like billing.is_subscribed."""
    try:
        with db.SessionLocal() as s:
            row = (
                s.query(CramKitPurchase)
                .filter(
                    CramKitPurchase.user_id == user_id,
                    CramKitPurchase.status == "paid",
                )
                .first()
            )
            return row is not None
    except Exception:
        log.exception("cram kit purchase check failed for user %s", user_id)
        return False


def owns_kit(user_id: str) -> bool:
    """Download entitlement: a paid purchase, or the site owner
    (BILLING_OWNER_EMAILS — full access, never billed, as everywhere)."""
    return billing.is_owner(user_id) or has_paid_purchase(user_id)


@router.get("/cram-kit")
def cram_kit_price() -> dict:
    """Public: the live one-time kit price from Stripe, so the page and
    the actual charge share one source. Falls back (never errors) when
    Stripe or the price id isn't configured. A one-time Price has no
    `recurring`, so billing._read_price reports the fallback's
    interval — "one-time" here."""
    return billing._read_price(_price_id(), PRICE_FALLBACK)


@router.post("/cram-kit/checkout")
async def create_cram_kit_checkout(
    request: Request, user_id: str = Depends(require_user_id)
) -> dict:
    """Create a Stripe Checkout Session in payment mode for the $9.99
    kit. Returns {checkout_url}. An optional JSON body
    ``{"attribution_tag": "vtn_..."}`` carries a Ventoryn campaign tag,
    validated and passed through exactly like subscription checkout.
    Already owning the kit is a 409 — never open a second session for a
    product the user already has."""
    stripe = billing._require_stripe()
    price_id = _price_id()
    if not price_id:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=NOT_CONFIGURED
        )
    if owns_kit(user_id):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already own the CISSP Exam Cram Kit. Download it from this page.",
        )
    body = {}
    try:
        parsed = await request.json()
        if isinstance(parsed, dict):
            body = parsed
    except Exception:
        pass  # no body, or not JSON — attribution is optional
    attribution_tag = None
    raw_tag = body.get("attribution_tag")
    if isinstance(raw_tag, str) and billing._ATTRIBUTION_TAG_RE.match(raw_tag):
        attribution_tag = raw_tag
    with db.SessionLocal() as s:
        user = s.get(User, user_id)
        email = user.email if user else None
        # Same fallback chain as subscription checkout (decision D3):
        # request tag, else the stored account tag inside its 30-day
        # window, else none.
        stored_tag = user.attribution_tag if user else None
        stored_fresh = bool(user) and billing._stored_tag_is_fresh(
            user, datetime.now(timezone.utc)
        )
    effective_tag = attribution_tag or (stored_tag if stored_fresh else None)
    # Record the capture BEFORE creating the Stripe session, like
    # subscription checkout: a DB failure fails cleanly with no session.
    if attribution_tag:
        billing._record_attribution(user_id, attribution_tag)
    attribution_meta = billing._attribution_metadata(effective_tag)
    metadata = {"user_id": user_id, "product": PRODUCT, **attribution_meta}
    app_url = os.environ.get("BILLING_APP_URL", "https://www.road2cissp.com").rstrip("/")
    session = stripe.checkout.Session.create(
        # customer_email, not a Stripe Customer: a kit-only buyer must
        # not get a subscriptions row (billing._get_or_create_customer
        # writes one) or a founding-membership place. The webhook keys
        # the purchase off metadata.user_id, not the customer.
        customer_email=email,
        mode="payment",
        line_items=[{"price": price_id, "quantity": 1}],
        success_url=f"{app_url}/cram-kit?purchase=success",
        cancel_url=f"{app_url}/cram-kit",
        metadata=metadata,
        # Same metadata on the PaymentIntent, so charge.refunded events
        # are self-describing (product=cram_kit) even before the
        # purchase row is matched by payment_intent id.
        payment_intent_data={"metadata": metadata},
        # Managed Payments is default-on for this Stripe account and
        # requires a tax_code on every product; ours have none, so
        # Session.create 400s without this (see billing.py checkout).
        # Prices stay flat ($9.99, no automatic tax handling today).
        managed_payments={"enabled": False},
        # Double-submit safety: same user + price retries the same
        # Session instead of creating a second charge.
        idempotency_key=f"cram-kit:{user_id}:{price_id}",
    )
    return {"checkout_url": session.url}


@router.get("/cram-kit/status")
def cram_kit_status(user_id: str = Depends(require_user_id)) -> dict:
    """The caller's kit state for the store page. A local DB read only —
    it must not depend on Stripe being configured or reachable.
    `owned` includes the owner bypass so the owner sees the download."""
    return {"owned": owns_kit(user_id), "configured": _configured()}


def _kit_pdf(lang: str) -> bytes:
    """The rendered kit PDF for `lang`, cached per content version.
    Content is imported lazily: cram_kit_content is authored separately
    and a missing/broken content module must 503 the download, never
    take the whole app down at import."""
    try:
        from cram_kit_content import CONTENT_VERSION, KIT_CONTENT
    except Exception:
        log.exception("cram kit content module unavailable")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="The Cram Kit download is not available yet.",
        )
    content = (KIT_CONTENT or {}).get(lang)
    if not content:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="The Cram Kit download is not available yet.",
        )
    key = (lang, str(CONTENT_VERSION))
    cached = _pdf_cache.get(key)
    if cached is None:
        cached = render_kit_pdf(content, lang, str(CONTENT_VERSION))
        _pdf_cache.clear()  # one version live at a time; drop stale bytes
        _pdf_cache[key] = cached
    return cached


@router.get("/cram-kit/download/{lang}")
def download_cram_kit(lang: str, user_id: str = Depends(require_user_id)) -> Response:
    """The kit PDF (en/fr/es) for owners of a paid purchase (or the site
    owner). 404 for an unknown language, 403 before purchase / after a
    full refund."""
    if lang not in LANGS:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Unknown language. Use en, fr or es.",
        )
    if not owns_kit(user_id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Purchase the CISSP Exam Cram Kit to download it.",
        )
    return Response(
        content=_kit_pdf(lang),
        media_type="application/pdf",
        headers={
            "Content-Disposition": (
                f'attachment; filename="road2cissp-cissp-cram-kit-{lang}.pdf"'
            )
        },
    )


# ----------------------------------------------------------------------
# Webhook fulfillment — called by billing.stripe_webhook (lazy import
# there; this module imports billing, so a top-level import back would
# be circular). Both functions are idempotent: Stripe redelivery is
# expected and must be a no-op.
# ----------------------------------------------------------------------

def record_checkout_completed(session_obj: dict) -> bool:
    """Record a paid kit purchase from checkout.session.completed.

    Returns True when the event was a kit purchase (recorded, or
    deterministically unprocessable and acknowledged), False when it is
    not a kit session at all — the caller then runs the subscription
    path. Raises on transient DB failure so the webhook 503s and Stripe
    redelivers."""
    metadata = session_obj.get("metadata") or {}
    if metadata.get("product") != PRODUCT:
        return False
    if session_obj.get("mode") != "payment":
        log.warning("cram kit checkout session %s is not payment mode; ignoring",
                    session_obj.get("id"))
        return True
    if session_obj.get("payment_status") != "paid":
        # e.g. an async payment method still settling: nothing to grant
        # yet. checkout.session.async_payment_succeeded is not handled —
        # card checkout (the only method enabled) pays synchronously.
        log.warning("cram kit checkout session %s not paid (%s); ignoring",
                    session_obj.get("id"), session_obj.get("payment_status"))
        return True
    user_id = metadata.get("user_id")
    session_id = session_obj.get("id")
    if not user_id or not session_id:
        log.warning("cram kit checkout session without user_id/id metadata; ignoring")
        return True
    payment_intent = session_obj.get("payment_intent")
    if isinstance(payment_intent, dict):  # expanded object, not an id
        payment_intent = payment_intent.get("id")
    with db.SessionLocal() as s:
        if s.get(User, user_id) is None:
            # Deterministically unprocessable (account deleted between
            # checkout and webhook): acknowledge, retrying cannot help.
            log.warning("cram kit purchase for unknown user %s; ignoring", user_id)
            return True
        row = (
            s.query(CramKitPurchase)
            .filter(CramKitPurchase.stripe_session_id == session_id)
            .first()
        )
        if row is None:
            s.add(
                CramKitPurchase(
                    user_id=user_id,
                    stripe_session_id=session_id,
                    stripe_payment_intent_id=payment_intent,
                    amount_total=session_obj.get("amount_total"),
                    currency=session_obj.get("currency"),
                    status="paid",
                )
            )
        elif row.stripe_payment_intent_id is None and payment_intent:
            # Redelivery: fill a missing payment intent, but NEVER flip
            # a refunded row back to paid — the refund may have landed
            # between the original delivery and this one.
            row.stripe_payment_intent_id = payment_intent
        s.commit()
    log.info("cram kit purchase recorded: user=%s session=%s", user_id, session_id)
    return True


def handle_charge_refunded(charge: dict) -> bool:
    """Revoke kit access on a FULL refund (charge.refunded).

    Returns True when the charge belongs to a kit purchase (revoked, or
    partial — no change, mirroring the subscription policy), False when
    it is not a kit charge — the caller then runs the subscription
    refund path. A full refund whose metadata says cram_kit but whose
    purchase row is missing raises, so the webhook 503s and Stripe
    redelivers after the checkout event lands (out-of-order delivery
    must not silently keep access)."""
    payment_intent = charge.get("payment_intent")
    if isinstance(payment_intent, dict):
        payment_intent = payment_intent.get("id")
    amount = charge.get("amount") or 0
    refunded = charge.get("amount_refunded") or 0
    full = refunded >= amount and amount > 0
    row = None
    if payment_intent:
        with db.SessionLocal() as s:
            row = (
                s.query(CramKitPurchase)
                .filter(CramKitPurchase.stripe_payment_intent_id == payment_intent)
                .first()
            )
            if row is not None:
                if not full:
                    log.info(
                        "partial refund for cram kit charge %s (%s of %s); access unchanged",
                        charge.get("id"), refunded, amount,
                    )
                    return True
                if row.status != "refunded":
                    row.status = "refunded"
                    s.commit()
                    log.info("cram kit purchase %s refunded; download revoked", row.id)
                return True
    if full and (charge.get("metadata") or {}).get("product") == PRODUCT:
        raise RuntimeError(
            "cram kit refund for unknown payment intent %s; retry after "
            "the checkout event is recorded" % payment_intent
        )
    return False


def handle_dispute(etype: str, dispute: dict, charge: dict) -> bool:
    """Suspend / restore / revoke kit access for a charge dispute.

    Returns True when the charge belongs to a kit purchase, False when
    it is not a kit charge (caller runs the subscription path). Open
    dispute -> "disputed" (download gate closes, owns_kit needs "paid");
    won / warning_closed -> back to "paid"; lost / charge_refunded ->
    "refunded". A dispute whose metadata says cram_kit but whose
    purchase row is missing raises on created, so the webhook 503s and
    Stripe redelivers after the checkout event lands."""
    payment_intent = charge.get("payment_intent") or dispute.get("payment_intent")
    if isinstance(payment_intent, dict):
        payment_intent = payment_intent.get("id")
    dstatus = dispute.get("status")
    if payment_intent:
        with db.SessionLocal() as s:
            row = (
                s.query(CramKitPurchase)
                .filter(CramKitPurchase.stripe_payment_intent_id == payment_intent)
                .first()
            )
            if row is not None:
                if dstatus in ("needs_response", "under_review",
                               "warning_needs_response", "warning_under_review"):
                    if row.status == "paid":
                        row.status = "disputed"
                        s.commit()
                        log.info("cram kit purchase %s disputed; download suspended", row.id)
                elif dstatus in ("won", "warning_closed"):
                    if row.status == "disputed":
                        row.status = "paid"
                        s.commit()
                        log.info("cram kit purchase %s dispute won; download restored", row.id)
                elif dstatus in ("lost", "charge_refunded"):
                    if row.status != "refunded":
                        row.status = "refunded"
                        s.commit()
                        log.info("cram kit purchase %s dispute lost; download revoked", row.id)
                return True
    if etype == "charge.dispute.created" and \
            (charge.get("metadata") or {}).get("product") == PRODUCT:
        raise RuntimeError(
            "cram kit dispute for unknown payment intent %s; retry after "
            "the checkout event is recorded" % payment_intent
        )
    return False
