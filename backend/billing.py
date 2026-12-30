"""Stripe subscription billing: $29 USD/mo for premium access.

Free tier (no payment): 5 sample lessons, 57 flashcards, 2 labs, all marketing pages.
Everything else requires an active subscription.

Env vars (never hardcoded):
  STRIPE_SECRET_KEY     — Stripe secret key (sk_...). If unset, billing endpoints 503.
  STRIPE_WEBHOOK_SECRET — signing secret for /billing/webhook (whsec_...).
  STRIPE_PRICE_ID       — the $29 USD/mo recurring Price id (price_...).
  STRIPE_PRICE_ID_ANNUAL — the $250 USD/yr recurring Price id (price_...).
  Until it is set, the annual plan shows on /pricing as coming soon and
  annual checkout refuses with a 503 — the monthly plan is unaffected.
  STRIPE_PRICE_ID_CRAM_KIT — the $9.99 USD one-time CISSP Exam Cram Kit
  Price id (price_...). Until it is set, the kit store (cram_kit.py)
  shows as not configured and kit checkout refuses with a 503 —
  subscriptions are unaffected.
  BILLING_APP_URL       — where to send users after checkout/cancel (default: https://www.road2cissp.com).
  BILLING_OWNER_EMAILS  — comma-separated emails with full access, never billed (the owner's accounts).

Subscription state lives in the `subscriptions` table and is written ONLY by the
Stripe webhook — client input is never trusted for access decisions. Gate premium
content with is_subscribed(user_id): True when status is "active" or "trialing"
and the current period has not provably ended (see _row_is_subscribed), or when
status is "past_due" and the 7-day grace from past_due_since has not expired,
or when the admin granted the user paid access in person (see ManualGrant —
recorded distinctly from Stripe state, never billed, revocable from /admin).

Refund / failed-payment policy (published on Pricing and in Terms):
  - 14-day money-back on a FIRST subscription; after that, refunds are
    case-by-case — a human decides, the code does not. The code enforces the
    consequence of a refund, not the decision: a fully-refunded subscription
    charge (charge.refunded, or refund.created/updated once the refund
    has succeeded and the charge is fully refunded) revokes access and
    cancels the Stripe subscription, so nobody keeps paying after a
    refund. Partial refunds change nothing automatically. A chargeback
    (charge.dispute.created) suspends access (status "disputed") without
    cancelling the Stripe subscription; dispute closed won restores the
    subscription's real Stripe status, lost/charge_refunded revokes and
    cancels. funds_withdrawn/funds_reinstated and refund.failed are
    logged only.
  - past_due gets a 7-day grace before access is revoked (PAST_DUE_GRACE).
"""
from __future__ import annotations

import logging
import os
import re
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, Request, status

import db
from auth.deps import require_user_id
from db_models import ManualGrant, ProcessedWebhookEvent, SchoolClass, SchoolMember, Subscription

log = logging.getLogger("billing")

router = APIRouter(prefix="/billing", tags=["billing"])

#: Stripe subscription statuses that count as "subscribed" for gating.
ACTIVE_STATUSES = {"active", "trialing"}

BILLING_UNAVAILABLE = "Billing is not configured yet. Set STRIPE_SECRET_KEY to enable subscriptions."


def _stripe():
    """Return the configured stripe module, or None when STRIPE_SECRET_KEY is unset."""
    key = os.environ.get("STRIPE_SECRET_KEY")
    if not key:
        return None
    import stripe

    stripe.api_key = key
    # Fail fast on network trouble: without this, a blackholed route (e.g. broken
    # IPv6 on the host) hangs checkout for minutes instead of erroring in seconds.
    # stripe-python exposes RequestsClient at the top level (>= 8); the old
    # stripe.http_client module path is gone in current releases, which made
    # this silently fall back to the 80 s default.
    client_cls = getattr(stripe, "RequestsClient", None) or getattr(
        getattr(stripe, "http_client", None), "RequestsClient", None
    )
    if client_cls is not None:
        try:
            stripe.default_http_client = client_cls(timeout=10)
        except Exception:
            log.warning("could not set the Stripe HTTP timeout; using the library default")
    return stripe


def _plain(obj):
    """A Stripe API object as a plain (recursive) dict.

    stripe-python >= 15 objects are no longer dict subclasses: `obj.get(...)`
    raises AttributeError ("'get' is a dict method, but a Price is not a
    dict"). Every Stripe response is converted here, where it enters our
    code, so the rest of billing reads plain dicts on any library version.
    Plain dicts (tests, already-converted data) pass through unchanged."""
    if obj is None or type(obj) is dict:
        return obj
    to_dict = getattr(obj, "to_dict", None)
    if callable(to_dict):
        return to_dict()
    if isinstance(obj, dict):
        return dict(obj)
    if hasattr(obj, "__dict__"):  # plain attribute objects (e.g. SimpleNamespace)
        return dict(vars(obj))
    return obj


def _period_end(sub: dict) -> int | None:
    """The subscription's current period end (unix seconds). Stripe API
    versions from 2025-03-31 moved it from the subscription onto its items;
    read the top level first, then the latest item period end."""
    top = sub.get("current_period_end")
    if top:
        return top
    items = ((sub.get("items") or {}).get("data")) or []
    ends = [it.get("current_period_end") for it in items if isinstance(it, dict) and it.get("current_period_end")]
    return max(ends) if ends else None


def _period_start(sub: dict) -> int | None:
    """The subscription's current period start (unix seconds).

    Mirrors _period_end exactly: top level first, then the earliest item
    period start. The lab-hours meter needs the start anchor to compute
    the current window (monthly slices for annual plans); the webhook
    stores it in subscriptions.current_period_start (Phase 0 lab-hours).
    """
    top = sub.get("current_period_start")
    if top:
        return top
    items = ((sub.get("items") or {}).get("data")) or []
    starts = [it.get("current_period_start") for it in items if isinstance(it, dict) and it.get("current_period_start")]
    return min(starts) if starts else None


def _require_stripe():
    stripe = _stripe()
    if stripe is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=BILLING_UNAVAILABLE,
        )
    return stripe


def cancel_subscription(stripe, stripe_subscription_id: str) -> None:
    """Cancel one Stripe subscription.

    Tolerant of a subscription that already ended in Stripe (the user is
    already not being charged, so that is success for our purposes) — the
    same tolerance as _revoke_for_refund. Any other Stripe error is a real
    failure and propagates so the caller can refuse to delete rather than
    leave the user paying after their account is gone.
    """
    try:
        stripe.Subscription.cancel(stripe_subscription_id)
    except Exception as exc:  # noqa: BLE001 — Stripe error shape varies by version
        message = str(exc).lower()
        if "canceled" in message or "cancelled" in message or "no such subscription" in message:
            log.info(
                "subscription %s already ended in Stripe; proceeding",
                stripe_subscription_id,
            )
        else:
            raise


def revoke_subscription(user_id: str) -> None:
    """Cancel the user's Stripe subscription (if one is still live) and
    mark the billing row canceled. Called by self-service account deletion.

    A row that is already canceled/trialing-ended/expired is a no-op
    (nothing to cancel). Cancel in Stripe BEFORE revoking locally, as
    _revoke_for_refund does: if billing is unconfigured while a live
    subscription exists, or the cancel itself fails, the 503 from
    _require_stripe (or the Stripe error) propagates and the delete
    refuses instead of leaving the user paying after their account is gone.
    """
    with db.SessionLocal() as s:
        row = s.get(Subscription, user_id)
        if row is None or row.status not in ("active", "past_due", "trialing", "disputed"):
            return
        sub_id = row.stripe_subscription_id
        if not sub_id:
            row.status = "canceled"
            s.commit()
            return
        stripe = _require_stripe()
        cancel_subscription(stripe, sub_id)
        row.status = "canceled"
        s.commit()


def _owner_emails() -> set[str]:
    """Email addresses that always have full access (the owner's accounts)."""
    raw = os.environ.get("BILLING_OWNER_EMAILS", "")
    return {e.strip().lower() for e in raw.split(",") if e.strip()}


def _user_email(user_id: str) -> str | None:
    try:
        with db.SessionLocal() as s:
            from db_models import User

            user = s.get(User, user_id)
            return user.email.lower() if user and user.email else None
    except Exception:
        return None


def is_owner(user_id: str) -> bool:
    """True when the user is the site owner (full access, never billed)."""
    email = _user_email(user_id)
    return bool(email and email in _owner_emails())


#: Clock-skew grace added to current_period_end in _row_is_subscribed().
#: Stripe keeps status "active" until period end, so this only catches rows
#: whose period provably ended without a status update (e.g. a missed
#: webhook) — it never revokes anyone early.
CLOCK_SKEW_GRACE = timedelta(minutes=5)

#: Grace after a failed renewal: a past_due subscription keeps access for 7
#: days from the day it went past_due, so a failed card (or a slow bank) does
#: not lock a learner out instantly. Anchored at past_due_since — NOT at
#: current_period_end, which Stripe advances to the end of the new (unpaid)
#: period when a renewal fails, so anchoring there would grant a full extra
#: month of free access.
PAST_DUE_GRACE = timedelta(days=7)


def _row_is_subscribed(row: Subscription | None, now: datetime | None = None) -> bool:
    """True when a subscriptions row grants access: status active/trialing
    AND the current period has not ended (plus a small clock-skew grace);
    or status past_due AND the 7-day grace from past_due_since has not
    expired. A missing period end (legacy row) falls back to the status
    alone; a past_due row with no past_due_since (legacy row, never synced
    since the anchor shipped) fails closed — the grace cannot be measured.
    `now` exists so the Apple transaction path (iap.py) can ask the
    question at the notification's time instead of the wall clock;
    callers that omit it get the wall clock, as before.
    """
    if row is None:
        return False
    now = now or datetime.now(timezone.utc)
    if row.status in ACTIVE_STATUSES:
        end = row.current_period_end
        if end is None:
            return True
        if end.tzinfo is None:  # SQLite returns naive datetimes; treat them as UTC
            end = end.replace(tzinfo=timezone.utc)
        return now < end + CLOCK_SKEW_GRACE
    if row.status == "past_due":
        since = row.past_due_since
        if since is None:
            return False
        if since.tzinfo is None:  # SQLite returns naive datetimes; treat them as UTC
            since = since.replace(tzinfo=timezone.utc)
        return now < since + PAST_DUE_GRACE
    return False


def is_subscribed(user_id: str) -> bool:
    """True when the user has an active (or trialing) subscription whose
    current period has not ended, an active admin-granted manual
    enrollment (in-person sign-up, see ManualGrant), or a seat in a school
    class that has not ended (see school.py). Never raises."""
    return _has_own_access(user_id) or bool(active_school_classes(user_id))


def _has_own_access(user_id: str) -> bool:
    """Paid access that does not come from a school. Never raises."""
    if is_owner(user_id):
        return True
    if has_active_manual_grant(user_id):
        return True
    try:
        with db.SessionLocal() as s:
            row = s.get(Subscription, user_id)
            return _row_is_subscribed(row)
    except Exception:  # fail closed on DB trouble, but don't take the app down
        log.exception("is_subscribed check failed for user %s", user_id)
        return False


def has_active_manual_grant(user_id: str) -> bool:
    """True when the admin granted this user paid access in person and it
    has not been revoked. Never raises — a DB failure fails closed."""
    try:
        with db.SessionLocal() as s:
            row = s.get(ManualGrant, user_id)
            return row is not None and row.revoked_at is None
    except Exception:
        log.exception("manual grant check failed for user %s", user_id)
        return False


def active_school_classes(user_id: str) -> list[tuple[SchoolClass, datetime]]:
    """The user's (class, joined_at) pairs that have not ended, latest end
    first. Never raises — a DB failure fails closed."""
    try:
        with db.SessionLocal() as s:
            rows = (
                s.query(SchoolClass, SchoolMember.joined_at)
                .join(SchoolMember, SchoolMember.class_id == SchoolClass.id)
                .filter(SchoolMember.user_id == user_id, SchoolClass.ends_at > datetime.now(timezone.utc))
                .order_by(SchoolClass.ends_at.desc())
                .all()
            )
            return [(c, joined_at) for c, joined_at in rows]
    except Exception:
        log.exception("school class check failed for user %s", user_id)
        return []


def ai_blocked_by_school(user_id: str) -> bool:
    """True when access comes only from a school and any of the user's classes
    has the AI tutor off. Someone who pays for their own access keeps it."""
    return _school_only(user_id, lambda c: not c.ai_enabled)


def voice_blocked_by_school(user_id: str) -> bool:
    """The same rule for the character voices."""
    return _school_only(user_id, lambda c: not c.voice_enabled)


def _school_only(user_id: str, off) -> bool:
    return any(off(c) for c, _ in active_school_classes(user_id)) and not _has_own_access(user_id)


def _get_or_create_customer(stripe, user_id: str, email: str | None) -> str:
    """Return the Stripe customer id for this user, creating one on first use."""
    with db.SessionLocal() as s:
        row = s.get(Subscription, user_id)
        if row and row.stripe_customer_id:
            return row.stripe_customer_id
        customer = stripe.Customer.create(
            email=email,
            metadata={"user_id": user_id},
        )
        s.merge(
            Subscription(
                user_id=user_id,
                stripe_customer_id=customer.id,
                status=row.status if row else "incomplete",
                stripe_subscription_id=row.stripe_subscription_id if row else None,
                current_period_end=row.current_period_end if row else None,
                cancel_at_period_end=row.cancel_at_period_end if row else False,
            )
        )
        s.commit()
        return customer.id


def _sync_from_subscription(user_id: str, sub, event_created: datetime | None = None,
                            force_status: bool = False) -> None:
    """Upsert the subscriptions row from a Stripe Subscription object (webhook source of truth).

    `event_created` is the webhook event's own timestamp: when the new status
    is past_due it becomes past_due_since — the anchor of the 7-day grace.
    It is set only on the transition INTO past_due (or when a legacy row has
    no anchor yet); later updated events while past_due must NOT reset it,
    or the grace would never expire. Leaving past_due clears it.
    """
    sub = _plain(sub)
    # Dispute suspension guard: while a chargeback is open the local row
    # is "disputed" and a routine subscription.updated(active) (renewal,
    # portal edit) must not resurrect access — only dispute.closed won
    # restores, via force_status. A NEW subscription id is unaffected.
    period_end = _period_end(sub)
    period_start = _period_start(sub)
    with db.SessionLocal() as s:
        row = s.get(Subscription, user_id)
        if row is None:
            row = Subscription(user_id=user_id, stripe_customer_id=sub["customer"])
            s.add(row)
        was_past_due = row.status == "past_due"
        suspended = (
            not force_status
            and row.status == "disputed"
            and row.stripe_subscription_id == sub["id"]
        )
        row.stripe_customer_id = sub["customer"]
        row.stripe_subscription_id = sub["id"]
        row.status = "disputed" if suspended else sub["status"]
        # Cancelled-but-paid-up: status stays "active" until the period
        # ends; this flag is what the account page reads to say "access
        # until <date>" (and offer Resume) instead of "renews <date>".
        row.cancel_at_period_end = bool(sub.get("cancel_at_period_end"))
        # A Stripe event is the latest writer: the row's provider is Stripe
        # again (an Apple purchase earlier flips it to "apple"; the Stripe
        # fields themselves are never cleared, so a later Apple purchase
        # still sees the real Stripe subscription).
        row.provider = "stripe"
        # Phase 0 lab-hours: store the period start anchor alongside the
        # end so the meter can compute the current window. A payload with
        # no start (old Stripe API shape) leaves the existing value alone
        # rather than clearing it.
        if period_start:
            row.current_period_start = datetime.fromtimestamp(period_start, tz=timezone.utc)
        row.current_period_end = (
            datetime.fromtimestamp(period_end, tz=timezone.utc) if period_end else None
        )
        if row.status == "past_due":
            if not was_past_due or row.past_due_since is None:
                row.past_due_since = event_created or datetime.now(timezone.utc)
        elif row.status != "disputed":
            row.past_due_since = None
        # disputed: preserve any past_due anchor for a possible restore.
        # Phase 3: copy the campaign tag from the Subscription metadata
        # into the account record — first-touch only. The subscription
        # object carries the tag (subscription_data at Checkout
        # creation), so a webhook that never saw the landing page can
        # still record how the subscriber arrived. A tag already on the
        # account is never overwritten. No capture time is set here: the
        # webhook carries no capture time, and the tag arrived via
        # Stripe, not a landing capture.
        tag = (sub.get("metadata") or {}).get("ventoryn_tag")
        if tag and _ATTRIBUTION_TAG_RE.match(tag):
            from db_models import User

            user = s.get(User, user_id)
            if user is not None and not user.attribution_tag:
                user.attribution_tag = tag
        s.commit()
    log.info("subscription synced: user=%s status=%s", user_id, sub["status"])
    # Founding-membership place: taken when access starts, kept through a
    # renewal or the past_due grace, freed when paid access ends. Never
    # fails the webhook — reconcile() repairs a missed sync.
    import enrollment

    enrollment.sync_user_safely(user_id)


#: Shown when the live Stripe price can't be read (local dev / billing unconfigured).
#: The frontend uses this so the page never renders a blank or wrong price.
PRICE_FALLBACK = {"configured": False, "display": "$29", "interval": "month"}

#: Annual equivalent: the decided $250/yr price, shown as coming soon until
#: STRIPE_PRICE_ID_ANNUAL is set in the Stripe dashboard and the env file.
#: `configured: False` is what the frontend uses to disable annual checkout.
ANNUAL_PRICE_FALLBACK = {"configured": False, "display": "$250", "interval": "year"}

#: Shape Ventoryn signs into a campaign link's utm_content param
#: (ventoryn/signature.py: make_tag). Road to CISSP has no way to
#: verify the signature itself (that key lives in Ventoryn) — it
#: only ever passes through a tag that already matches Ventoryn's
#: own shape, validated here, never trusted as proof by itself.
_ATTRIBUTION_TAG_RE = re.compile(r"^vtn_[A-Za-z0-9_.-]{1,120}$")


#: Road to CISSP's site id on Ventoryn. Every Checkout carries it so
#: Ventoryn counts the sale as a paying customer (unattributed unless a
#: campaign tag rides along). VENTORYN_SITE_ID overrides it; "off" (or
#: anything that is not 24 hex chars) turns the metadata off.
VENTORYN_SITE_ID_DEFAULT = "418e926be25e251d95badb9e"
_VENTORYN_SITE_ID_RE = re.compile(r"^[0-9a-f]{24}$")


def _ventoryn_site_id() -> str | None:
    site_id = os.environ.get("VENTORYN_SITE_ID", VENTORYN_SITE_ID_DEFAULT).strip()
    return site_id if _VENTORYN_SITE_ID_RE.match(site_id) else None


def _attribution_metadata(attribution_tag: str | None) -> dict:
    """Ventoryn metadata for a Checkout Session: the site id always
    (unless turned off), plus the campaign tag when it is present and
    well-formed. Never blocks or alters checkout itself."""
    site_id = _ventoryn_site_id()
    if not site_id:
        return {}
    meta = {"ventoryn_site_id": site_id}
    if attribution_tag and _ATTRIBUTION_TAG_RE.match(attribution_tag):
        meta["ventoryn_tag"] = attribution_tag
    return meta


#: Attribution window (decision D3): a stored campaign tag attributes a
#: checkout only within 30 days of capture. Enforced server-side from
#: users.attribution_captured_at; no browser timestamp is trusted.
ATTRIBUTION_WINDOW = timedelta(days=30)


def _stored_tag_is_fresh(user, now: datetime) -> bool:
    """True when the user's stored tag may still attribute a checkout:
    captured within the 30-day window. A legacy row with a tag but no
    captured_at (PR #37 shipped before the timestamp existed) is
    treated as fresh — it is at most a few days old, and first-touch
    preservation wins over guessing an expiry. SQLite returns naive
    datetimes; treat them as UTC."""
    if not user.attribution_tag:
        return False
    if user.attribution_captured_at is None:
        return True
    captured = user.attribution_captured_at
    if captured.tzinfo is None:
        captured = captured.replace(tzinfo=timezone.utc)
    return now - captured <= ATTRIBUTION_WINDOW


def _record_attribution(user_id: str, attribution_tag: str) -> None:
    """First-touch only: a user's recorded tag is never overwritten by a
    later visit through a different campaign — except when the stored
    tag is older than the 30-day window, in which case a fresh capture
    replaces it (the old campaign no longer owns the visit). The capture
    time is recorded alongside the tag so the window can be enforced
    server-side. Recorded regardless of whether VENTORYN_SITE_ID is
    configured — it is Road to CISSP's own record of how the visitor
    arrived, independent of whether the Stripe metadata pass-through to
    Ventoryn is turned on."""
    if not _ATTRIBUTION_TAG_RE.match(attribution_tag):
        return
    now = datetime.now(timezone.utc)
    with db.SessionLocal() as s:
        from db_models import User

        user = s.get(User, user_id)
        if user is None:
            return
        if user.attribution_tag and _stored_tag_is_fresh(user, now):
            return  # first-touch preserved
        user.attribution_tag = attribution_tag
        user.attribution_captured_at = now
        s.commit()


def _format_price(unit_amount: int | None, currency: str) -> str:
    """Cents + currency -> a compact display string: 1900/usd -> "$19", 999 -> "$9.99"."""
    if unit_amount is None:
        return ""
    symbol = {"usd": "$", "eur": "€", "gbp": "£"}.get((currency or "").lower(), "")
    dollars = unit_amount / 100
    body = f"{dollars:.0f}" if unit_amount % 100 == 0 else f"{dollars:.2f}"
    return f"{symbol}{body}"


def _read_price(price_id: str | None, fallback: dict) -> dict:
    """One Stripe Price as the public price shape, or `fallback` when Stripe
    is unconfigured or the price can't be read — so the pricing page always
    renders instead of erroring."""
    stripe = _stripe()
    if stripe is None or not price_id:
        return dict(fallback)
    try:
        price = _plain(stripe.Price.retrieve(price_id))
        unit = price.get("unit_amount")
        currency = price.get("currency", "usd")
        interval = (price.get("recurring") or {}).get("interval", fallback.get("interval", "month"))
        return {
            "configured": True,
            "unit_amount": unit,
            "currency": currency,
            "interval": interval,
            "display": _format_price(unit, currency),
        }
    except Exception:  # network/stripe error — fall back rather than break the page
        log.exception("read_price: could not read Stripe price %s", price_id)
        return dict(fallback)


@router.get("/price")
def plan_price() -> dict:
    """Public: the live subscription price from Stripe, so the page, the structured
    data, and the actual charge share one source. Falls back (never errors) when
    Stripe isn't configured, so the pricing page always renders."""
    return _read_price(os.environ.get("STRIPE_PRICE_ID"), PRICE_FALLBACK)


@router.get("/plans")
def plan_prices() -> dict:
    """Public: both subscription prices — monthly (live Stripe or fallback)
    and annual (live Stripe when STRIPE_PRICE_ID_ANNUAL is set, else the
    $250/yr not-configured fallback). The pricing page uses this so the two
    options and the actual charges share one source."""
    return {
        "monthly": _read_price(os.environ.get("STRIPE_PRICE_ID"), PRICE_FALLBACK),
        "annual": _read_price(os.environ.get("STRIPE_PRICE_ID_ANNUAL"), ANNUAL_PRICE_FALLBACK),
    }


@router.post("/checkout")
async def create_checkout(request: Request,
                          user_id: str = Depends(require_user_id)) -> dict:
    """Create a Stripe Checkout Session in subscription mode. Returns { checkout_url }.
    An optional JSON body ``{"attribution_tag": "vtn_..."}`` carries a
    Ventoryn campaign tag captured on the landing page; it is validated
    for shape and passed through to Stripe metadata (see
    _attribution_metadata) — never trusted as proof of attribution by
    itself, and never required for checkout to work.
    An optional ``{"plan": "annual"}`` buys the yearly plan ($250/yr)
    instead of the monthly one (default); annual checkout 503s until
    STRIPE_PRICE_ID_ANNUAL is set."""
    stripe = _require_stripe()
    body = {}
    try:
        parsed = await request.json()
        if isinstance(parsed, dict):
            body = parsed
    except Exception:
        pass  # no body, or not JSON — plan defaults to monthly, attribution is optional
    plan = body.get("plan") or "monthly"
    if plan not in ("monthly", "annual"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail='Unknown plan. Use "monthly" or "annual".',
        )
    if plan == "annual":
        price_id = os.environ.get("STRIPE_PRICE_ID_ANNUAL")
        if not price_id:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Annual billing is not configured yet. Set STRIPE_PRICE_ID_ANNUAL to enable it.",
            )
    else:
        price_id = os.environ.get("STRIPE_PRICE_ID")
        if not price_id:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Billing is not configured yet. Set STRIPE_PRICE_ID to enable subscriptions.",
            )
    attribution_tag = None
    raw_tag = body.get("attribution_tag")
    if isinstance(raw_tag, str) and _ATTRIBUTION_TAG_RE.match(raw_tag):
        attribution_tag = raw_tag
    # Stripe-row check only (not is_subscribed): a manual enrollee may still
    # convert to a real Stripe subscription — the grant is no reason to block
    # checkout, and the webhook then becomes the source of truth.
    with db.SessionLocal() as s:
        _stripe_row = s.get(Subscription, user_id)
    if _stripe_row is not None and _stripe_row.status == "disputed":
        # The Stripe subscription is still live (suspended locally only);
        # a second checkout would double-charge once the dispute closes.
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A payment dispute is open on your subscription. Contact support.",
        )
    if is_owner(user_id) or _row_is_subscribed(_stripe_row):
        # Already paying: never open a second Checkout Session (a second
        # live subscription would double-charge while the single
        # subscriptions row tracks only the newest). Manage/cancel via the
        # Customer Portal instead.
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Already subscribed. Manage your subscription in the Customer Portal.",
        )
    # Founding-membership capacity: hold a place for this checkout. Refused
    # only when every place is taken; any other bookkeeping failure must not
    # block a sale (reconcile() repairs the allocation later).
    import enrollment

    try:
        enrollment.reserve(user_id)
    except enrollment.CapacityFull:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="All founding memberships are taken right now. Please check back soon.",
        )
    except Exception:
        log.exception("could not reserve a membership place for %s; continuing checkout", user_id)
    app_url = os.environ.get("BILLING_APP_URL", "https://www.road2cissp.com").rstrip("/")
    with db.SessionLocal() as s:
        from db_models import User

        user = s.get(User, user_id)
        email = user.email if user else None
        # Fallback chain (decision D3): the tag that rides to Stripe is
        # the request tag when one arrives, else the stored account tag
        # when it is still inside the 30-day window, else none — so a
        # tag captured on one device still attributes a checkout from
        # another. The subscription's attribution is the tag on that
        # subscription's metadata; the DB record is the account-level
        # fallback.
        stored_tag = user.attribution_tag if user else None
        stored_fresh = bool(user) and _stored_tag_is_fresh(user, datetime.now(timezone.utc))
    effective_tag = attribution_tag or (stored_tag if stored_fresh else None)
    # Record the capture BEFORE creating the Stripe session: a DB failure
    # here fails checkout cleanly with no session created, instead of
    # losing the checkout URL after the session already exists.
    if attribution_tag:
        _record_attribution(user_id, attribution_tag)
    customer_id = _get_or_create_customer(stripe, user_id, email)
    attribution_meta = _attribution_metadata(effective_tag)
    session = stripe.checkout.Session.create(
        customer=customer_id,
        mode="subscription",
        line_items=[{"price": price_id, "quantity": 1}],
        success_url=f"{app_url}/app?subscribed=1",
        cancel_url=f"{app_url}/pricing",
        metadata={"user_id": user_id, **attribution_meta},
        # Put user_id (and the attribution metadata) on the Subscription
        # object itself, so subscription events are self-describing and do
        # not depend on the customer-ID fallback lookup.
        subscription_data={"metadata": {"user_id": user_id, **attribution_meta}},
        # Managed Payments is enabled by default on this Stripe account and
        # requires every product to carry a tax_code; ours don't, so every
        # Session.create 400s ("Invalid line_items[0]: the product tax code
        # is missing" — ten 400s in the Stripe Logs, 2026-11-23, both plans).
        # Disable it for the checkout session: prices stay flat ($29/$250,
        # no tax handling today). Setting tax codes later is a separate
        # decision, not part of this fix.
        managed_payments={"enabled": False},
        # Double-submit safety: same user + plan + price retries the same Session
        # instead of creating a second one. v2: the v1 keys cached Stripe's
        # 400 responses, which idempotency replays for up to 24h (proven: the
        # 05:14 annual request replayed the original req_7ImuZFRmhWx8m0), so
        # a fresh key is required for the first post-fix attempt to reach
        # Stripe at all.
        idempotency_key=f"checkout:{user_id}:{plan}:{price_id}:v2",
    )
    return {"checkout_url": session.url}


@router.get("/status")
def subscription_status(user_id: str = Depends(require_user_id)) -> dict:
    """The access state below, plus the user's running school classes. Those are
    listed whatever gives the access, so every student can reach "Leave the class"."""
    access = _access_status(user_id)
    if classes := active_school_classes(user_id):
        access["classes"] = [{"class_name": c.class_name, "join_code": c.join_code} for c, _ in classes]
    return access


def _access_status(user_id: str) -> dict:
    """Return the caller's subscription state for the frontend paywall.
    A local DB read only — it must not depend on Stripe being configured
    or reachable."""
    if is_owner(user_id):
        return {"subscribed": True, "status": "owner", "provider": None, "plan": None, "current_period_end": None, "cancel_at_period_end": False}
    with db.SessionLocal() as s:
        row = s.get(Subscription, user_id)
    subscribed = _row_is_subscribed(row)
    status = row.status if row else "none"
    provider = row.provider if row else None
    plan = _apple_plan(row) if row else None
    if not subscribed and has_active_manual_grant(user_id):
        # Admin-granted access (in-person enrollment): paid access with no
        # Stripe record. The status is "manual" so the paywall and the
        # admin board never mistake it for a Stripe subscription — and the
        # provider is "manual" too, so the UI offers no store to manage in.
        subscribed = True
        status = "manual"
        provider = "manual"
        plan = None
    if not subscribed and (classes := active_school_classes(user_id)):
        school_class = classes[0][0]
        return {
            "subscribed": True,
            "status": "school",
            "provider": "school",
            "plan": None,
            # SQLite (dev) returns naive datetimes; the browser needs the UTC offset.
            "current_period_end": school_class.ends_at.replace(tzinfo=school_class.ends_at.tzinfo or timezone.utc).isoformat(),
            "cancel_at_period_end": False,
            "school": {
                "school_name": school_class.school_name,
                "class_name": school_class.class_name,
                "join_code": school_class.join_code,
            },
        }
    return {
        "subscribed": subscribed,
        "status": status,
        # Which store sold the subscription — the UI routes "Manage
        # subscription" to the Stripe portal or to iOS Settings from this.
        "provider": provider,
        # The plan ("monthly" | "annual") for Apple rows, from the verified
        # product ID. Stripe rows do not store a price id, so the plan is
        # None there — the portal is the same either way.
        "plan": plan,
        "current_period_end": row.current_period_end.isoformat() if row and row.current_period_end else None,
        # True after an in-app/portal cancel: access runs to
        # current_period_end, then stops — no renewal charge.
        "cancel_at_period_end": bool(row.cancel_at_period_end) if row else False,
    }


def _apple_plan(row: Subscription) -> str | None:
    """Plan name for an Apple subscription row, from its verified product
    ID. Function-level import: iap.py imports enrollment, which imports
    this module — a top-level import would be circular."""
    if row.provider != "apple" or not row.apple_product_id:
        return None
    from iap import IAP_PRODUCTS

    return IAP_PRODUCTS.get(row.apple_product_id)


@router.post("/portal")
def customer_portal(user_id: str = Depends(require_user_id)) -> dict:
    """Create a Stripe Customer Portal session for self-serve manage/cancel. Returns { portal_url }."""
    stripe = _require_stripe()
    with db.SessionLocal() as s:
        row = s.get(Subscription, user_id)
    if row is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No billing customer yet. Subscribe first.",
        )
    app_url = os.environ.get("BILLING_APP_URL", "https://www.road2cissp.com").rstrip("/")
    session = stripe.billing_portal.Session.create(
        customer=row.stripe_customer_id,
        return_url=f"{app_url}/signin",
    )
    return {"portal_url": session.url}


def _set_cancel_at_period_end(user_id: str, cancel: bool) -> dict:
    """Cancel (at period end) or resume the caller's Stripe subscription.

    In-app, one click — the Customer Portal stays for payment-method
    updates, but cancelling must not depend on the portal's dashboard
    configuration. Access continues until current_period_end either way:
    cancel only stops the renewal charge, resume re-enables it. The
    returned Stripe object is synced locally at once (the webhook that
    follows writes the same state)."""
    stripe = _require_stripe()
    with db.SessionLocal() as s:
        row = s.get(Subscription, user_id)
        sub_id = row.stripe_subscription_id if row else None
        provider = row.provider if row else None
        row_status = row.status if row else None
    if provider == "apple":
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This subscription is billed through the App Store — cancel or resume it in iOS Settings.",
        )
    if not sub_id or row_status not in ("active", "trialing", "past_due", "disputed"):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No active subscription to cancel or resume.",
        )
    try:
        updated = stripe.Subscription.modify(sub_id, cancel_at_period_end=cancel)
    except Exception as exc:  # noqa: BLE001 — Stripe error shape varies by version
        log.exception("cancel/resume failed for user %s", user_id)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Stripe could not update the subscription. Please try again.",
        ) from exc
    _sync_from_subscription(user_id, updated)
    return subscription_status(user_id)


@router.post("/cancel")
def cancel_at_period_end(user_id: str = Depends(require_user_id)) -> dict:
    """Cancel renewal; full access continues until the period ends."""
    return _set_cancel_at_period_end(user_id, True)


@router.post("/resume")
def resume_subscription(user_id: str = Depends(require_user_id)) -> dict:
    """Undo a pending cancellation before the period ends."""
    return _set_cancel_at_period_end(user_id, False)


def _event_created_dt(event: dict) -> datetime | None:
    """Stripe event `created` (unix seconds) as an aware datetime, or None
    when the event carries no usable timestamp."""
    created = event.get("created")
    if not isinstance(created, (int, float)):
        return None
    try:
        return datetime.fromtimestamp(created, tz=timezone.utc)
    except (OverflowError, OSError, ValueError):
        return None


def _is_event_processed(stripe_event_id: str) -> bool:
    """True when this Stripe event id was already applied. A DB error here
    fails open (returns False) — the dispatch below will fail the same way
    and the webhook returns 503, so Stripe redelivers."""
    try:
        with db.SessionLocal() as s:
            return s.get(ProcessedWebhookEvent, stripe_event_id) is not None
    except Exception:
        log.exception("processed-event lookup failed for %s", stripe_event_id)
        return False


#: Event types after which a subscription id is terminal: Stripe never
#: reactivates the same subscription id after `deleted` (a resubscribe
#: mints a new id), and a full-refund revocation cancels the subscription
#: in Stripe before revoking locally. Used by the ordering guard for the
#: equal-timestamp case below.
_TERMINAL_EVENT_TYPES = {"customer.subscription.deleted", "charge.refunded"}


def _last_applied_event(
    stripe_subscription_id: str,
) -> tuple[datetime, str] | None:
    """(event_created, event_type) of the newest event applied for this
    subscription, or None when none was applied yet. Ties on
    event_created (Stripe timestamps are whole seconds) break toward the
    most recently applied event."""
    with db.SessionLocal() as s:
        row = (
            s.query(ProcessedWebhookEvent)
            .filter(
                ProcessedWebhookEvent.stripe_subscription_id
                == stripe_subscription_id,
                ProcessedWebhookEvent.event_created.isnot(None),
            )
            .order_by(
                ProcessedWebhookEvent.event_created.desc(),
                ProcessedWebhookEvent.processed_at.desc(),
            )
            .first()
        )
        if row is None:
            return None
        created, event_type = row.event_created, row.event_type
    if created.tzinfo is None:  # SQLite returns naive datetimes
        created = created.replace(tzinfo=timezone.utc)
    return created, event_type


def _record_processed_event(
    stripe_event_id: str,
    stripe_subscription_id: str,
    event_type: str,
    event_created: datetime | None,
) -> None:
    """Persist an applied event id. Called only after the state change is
    durably committed, so a failure here (503) makes Stripe redeliver an
    event whose re-apply is a harmless upsert."""
    with db.SessionLocal() as s:
        s.merge(
            ProcessedWebhookEvent(
                stripe_event_id=stripe_event_id,
                stripe_subscription_id=stripe_subscription_id,
                event_type=event_type,
                event_created=event_created,
            )
        )
        s.commit()


def _revoke_for_refund(stripe, charge: dict) -> str | None:
    """Handle a fully-refunded subscription charge (charge.refunded).

    A FULL refund of a subscription invoice revokes access AND cancels the
    Stripe subscription, so the learner is not billed again next month for a
    subscription they were refunded for. Returns the subscription id
    revoked, or None when nothing was done.

    Partial refunds change nothing automatically (case-by-case by policy).
    A charge with no subscription invoice (this product sells no one-off
    charges) is logged and left alone. The revoke only applies when the
    invoice's subscription is the one the row currently tracks — so a refund
    for an OLD subscription cannot revoke a NEW one if the learner
    resubscribed since. Re-delivery is safe: a row already canceled fails
    the status guard and is skipped.
    """
    amount = charge.get("amount") or 0
    refunded = charge.get("amount_refunded") or 0
    charge_id = charge.get("id")
    if refunded < amount:
        log.info(
            "partial refund for charge %s (%s of %s refunded); access unchanged",
            charge_id, refunded, amount,
        )
        return None
    invoice_id = charge.get("invoice")
    sub_id = None
    if invoice_id:
        invoice = _plain(stripe.Invoice.retrieve(invoice_id))
        # API versions from 2025-03-31 moved invoice.subscription under
        # invoice.parent.subscription_details.subscription.
        sub_id = invoice.get("subscription") or (
            ((invoice.get("parent") or {}).get("subscription_details") or {}).get("subscription")
        )
    if not sub_id:
        log.info("refunded charge %s has no subscription invoice; access unchanged", charge_id)
        return None
    with db.SessionLocal() as s:
        row = (
            s.query(Subscription)
            .filter(Subscription.stripe_subscription_id == sub_id)
            .first()
        )
        if row is None or row.status not in ("active", "trialing", "past_due", "disputed"):
            log.info(
                "refunded charge %s: subscription %s not active (row=%s); nothing to revoke",
                charge_id, sub_id, row.status if row else None,
            )
            return None
    # Cancel in Stripe BEFORE revoking locally: a failure here 503s and
    # Stripe redelivers with nothing changed. A subscription already ended
    # in Stripe (a redelivery after a successful cancel) is not an error —
    # the local revoke below still applies.
    try:
        stripe.Subscription.cancel(sub_id)
    except Exception as exc:  # noqa: BLE001 — Stripe error shape varies by version
        message = str(exc).lower()
        if "canceled" in message or "cancelled" in message or "no such subscription" in message:
            log.info("subscription %s already ended in Stripe; proceeding with local revoke", sub_id)
        else:
            raise
    with db.SessionLocal() as s:
        row = (
            s.query(Subscription)
            .filter(Subscription.stripe_subscription_id == sub_id)
            .first()
        )
        refunded_user = None
        if row is not None and row.status in ("active", "trialing", "past_due", "disputed"):
            row.status = "canceled"
            row.current_period_end = datetime.now(timezone.utc)
            row.past_due_since = None
            refunded_user = row.user_id
            s.commit()
    if refunded_user:
        import enrollment

        enrollment.sync_user_safely(refunded_user)  # a full refund ends access: free the place
    log.info("subscription %s revoked after full refund of charge %s", sub_id, charge_id)
    return sub_id



def _id_of(value) -> str | None:
    """A Stripe id field that may arrive expanded as an object."""
    if isinstance(value, dict):
        return value.get("id")
    return value


def _subscription_id_for_charge(stripe, charge: dict) -> str | None:
    """The subscription a charge paid for, via its invoice. None for a
    one-off charge (Cram Kit) — customer/metadata alone are NOT used, so
    an old charge can never revoke a newer resubscription."""
    invoice_id = _id_of(charge.get("invoice"))
    if not invoice_id:
        return None
    invoice = _plain(stripe.Invoice.retrieve(invoice_id))
    # API versions from 2025-03-31 moved invoice.subscription under
    # invoice.parent.subscription_details.subscription.
    return invoice.get("subscription") or (
        ((invoice.get("parent") or {}).get("subscription_details") or {}).get("subscription")
    )


def _retrieve_charge(stripe, charge_ref) -> dict | None:
    if isinstance(charge_ref, dict) and charge_ref.get("id"):
        return charge_ref
    if not charge_ref:
        return None
    return _plain(stripe.Charge.retrieve(charge_ref))


def _handle_refund_event(stripe, refund: dict) -> str | None:
    """refund.created / refund.updated: once a refund has SUCCEEDED,
    re-run the charge.refunded logic against the charge's cumulative
    amount_refunded — full revokes, partial changes nothing. Pending /
    failed / canceled refunds change nothing (refund.failed is logged
    by the caller). Returns the subscription id revoked, if any."""
    if refund.get("status") != "succeeded":
        log.info("refund %s status=%s; access unchanged",
                 refund.get("id"), refund.get("status"))
        return None
    charge = _retrieve_charge(stripe, refund.get("charge"))
    if charge is None:
        log.warning("succeeded refund %s has no charge; access unchanged",
                    refund.get("id"))
        return None
    import cram_kit

    if cram_kit.handle_charge_refunded(charge):
        return None
    return _revoke_for_refund(stripe, charge)


#: Dispute statuses that mean the chargeback is still open.
_DISPUTE_OPEN = {"needs_response", "under_review",
                 "warning_needs_response", "warning_under_review"}
#: Dispute closed in our favour (warning_closed: inquiry closed, no
#: chargeback ever taken) — access is restored.
_DISPUTE_WON = {"won", "warning_closed"}
#: Dispute closed against us — money is gone, access stays revoked.
_DISPUTE_LOST = {"lost", "charge_refunded"}


def _has_newer_dispute_close(sub_id: str, event_created) -> bool:
    """True when a dispute.closed for this subscription was already
    applied at/after `event_created` — an out-of-order dispute.created
    delivered after the close must not re-suspend a restored row."""
    if event_created is None:
        return False
    with db.SessionLocal() as s:
        rows = (
            s.query(ProcessedWebhookEvent)
            .filter(
                ProcessedWebhookEvent.stripe_subscription_id == sub_id,
                ProcessedWebhookEvent.event_type == "charge.dispute.closed",
                ProcessedWebhookEvent.event_created.isnot(None),
            )
            .all()
        )
    for row in rows:
        created = row.event_created
        if created.tzinfo is None:
            created = created.replace(tzinfo=timezone.utc)
        if created >= event_created:
            return True
    return False


def _handle_dispute_event(stripe, etype: str, dispute: dict,
                          event_created) -> str | None:
    """charge.dispute.* — suspend on open, restore on won, revoke on lost.

    The Stripe subscription is NOT cancelled while the dispute is open
    (a won dispute must be able to restore it); it IS cancelled when the
    dispute is lost, so the learner is not billed again for access they
    no longer have. funds_withdrawn / funds_reinstated are logged only
    (the caller logs them; they never reach here). Returns the
    subscription id affected, or None for a Cram Kit / unknown charge."""
    charge = _retrieve_charge(stripe, dispute.get("charge"))
    if charge is None:
        log.warning("dispute %s has no charge; access unchanged", dispute.get("id"))
        return None
    import cram_kit

    if cram_kit.handle_dispute(etype, dispute, charge):
        return None
    sub_id = _subscription_id_for_charge(stripe, charge)
    if not sub_id:
        log.info("dispute %s charge %s has no subscription invoice; access unchanged",
                 dispute.get("id"), charge.get("id"))
        return None
    dstatus = dispute.get("status")
    log.info("dispute %s %s status=%s reason=%s amount=%s subscription=%s",
             dispute.get("id"), etype, dstatus, dispute.get("reason"),
             dispute.get("amount"), sub_id)

    if dstatus in _DISPUTE_OPEN:
        if _has_newer_dispute_close(sub_id, event_created):
            log.info("dispute %s open event predates applied close for %s; skipping",
                     dispute.get("id"), sub_id)
            return sub_id
        suspended_user = None
        with db.SessionLocal() as s:
            row = (s.query(Subscription)
                   .filter(Subscription.stripe_subscription_id == sub_id).first())
            if row is not None and row.status in ("active", "trialing", "past_due"):
                row.status = "disputed"
                suspended_user = row.user_id
                s.commit()
            elif row is not None and row.status == "disputed":
                suspended_user = row.user_id  # redelivery / updated: already suspended
        if suspended_user:
            import enrollment

            enrollment.sync_user_safely(suspended_user)
        return sub_id

    if dstatus in _DISPUTE_WON:
        with db.SessionLocal() as s:
            row = (s.query(Subscription)
                   .filter(Subscription.stripe_subscription_id == sub_id).first())
            user_id = row.user_id if row is not None and row.status == "disputed" else None
        if user_id is None:
            # Already canceled (e.g. refunded meanwhile) or never
            # suspended: a won dispute does not resurrect access.
            log.info("dispute %s won but subscription %s not suspended; nothing to restore",
                     dispute.get("id"), sub_id)
            return sub_id
        # Restore the subscription's real Stripe state (active, past_due,
        # or canceled if it ended during the dispute).
        sub = stripe.Subscription.retrieve(sub_id)
        _sync_from_subscription(user_id, sub, event_created, force_status=True)
        return sub_id

    if dstatus in _DISPUTE_LOST:
        # Cancel in Stripe BEFORE revoking locally (same ordering as
        # _revoke_for_refund): failure 503s, Stripe redelivers.
        cancel_subscription(stripe, sub_id)
        revoked_user = None
        with db.SessionLocal() as s:
            row = (s.query(Subscription)
                   .filter(Subscription.stripe_subscription_id == sub_id).first())
            if row is not None and row.status in ("active", "trialing", "past_due", "disputed"):
                row.status = "canceled"
                row.current_period_end = datetime.now(timezone.utc)
                row.past_due_since = None
                revoked_user = row.user_id
                s.commit()
        if revoked_user:
            import enrollment

            enrollment.sync_user_safely(revoked_user)
        return sub_id

    log.info("dispute %s unhandled status=%s; access unchanged",
             dispute.get("id"), dstatus)
    return sub_id


@router.post("/webhook")
async def stripe_webhook(request: Request) -> dict:
    """Stripe event webhook. No auth — the signature is the auth.

    Returns 200 only after the state change is durably committed (or for
    events that are deterministically unprocessable, e.g. an unknown
    customer after the fallback lookup). Transient failures — Stripe API
    or DB errors inside the dispatch — return 503 so Stripe redelivers
    with backoff instead of the payment silently never activating.
    Duplicate deliveries (same event id) and stale events (older than the
    last-applied event for that subscription — or in the same second as a
    terminal deleted/refund event for it, see the ordering guard) are
    acknowledged with 200 without re-applying.
    """
    stripe = _stripe()
    webhook_secret = os.environ.get("STRIPE_WEBHOOK_SECRET")
    if stripe is None or not webhook_secret:
        log.warning("webhook received but billing is not configured")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=BILLING_UNAVAILABLE,
        )
    payload = await request.body()
    sig = request.headers.get("stripe-signature", "")
    try:
        event = _plain(stripe.Webhook.construct_event(payload, sig, webhook_secret))
    except Exception as exc:  # bad signature or malformed payload
        log.warning("webhook signature verification failed: %s", exc)
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid signature")

    etype = event["type"]
    event_id = event.get("id")
    event_created = _event_created_dt(event)
    log.info("webhook event: %s", etype)

    # Idempotency: Stripe may deliver the same event more than once.
    if event_id and _is_event_processed(event_id):
        log.info("webhook event %s already processed; skipping", event_id)
        return {"received": True}

    # Ordering: ignore events older than the last-applied event for the
    # same subscription, so a delayed updated(active) cannot resurrect a
    # subscription that a newer deleted(canceled) already cancelled.
    # Stripe `created` is whole seconds, so an updated(active) generated
    # just before a deleted can carry the SAME timestamp as the deleted;
    # `event_created < last_applied` alone would let it through and
    # resurrect the row. A non-terminal event in the same second as an
    # applied terminal event (deleted, or a full-refund revocation) for
    # the same subscription id is therefore also stale: that id can
    # never legitimately become active again (a resubscribe mints a new
    # id, which this per-id guard does not block). Same-second
    # non-terminal sequences (checkout.completed then updated) still
    # apply in arrival order, and a strictly newer event always applies
    # — it is Stripe's latest word on the subscription.
    data_object = (event.get("data") or {}).get("object") or {}
    sub_id_for_ordering = None
    if etype == "checkout.session.completed":
        sub_id_for_ordering = data_object.get("subscription")
    elif etype in ("customer.subscription.updated", "customer.subscription.deleted"):
        sub_id_for_ordering = data_object.get("id")
    if event_created is not None and sub_id_for_ordering:
        try:
            last_applied = _last_applied_event(sub_id_for_ordering)
        except Exception:
            log.exception("webhook ordering check failed for event %s", etype)
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Webhook handler failed; Stripe will retry.",
            )
        if last_applied is not None:
            last_created, last_type = last_applied
            stale = event_created < last_created or (
                event_created == last_created
                and last_type in _TERMINAL_EVENT_TYPES
                and etype not in _TERMINAL_EVENT_TYPES
            )
            if stale:
                log.info(
                    "stale webhook event %s (%s) for subscription %s; "
                    "last applied %s (%s) — skipping",
                    event_id,
                    etype,
                    sub_id_for_ordering,
                    last_created,
                    last_type,
                )
                return {"received": True}

    try:
        applied_sub_id: str | None = None
        if etype == "checkout.session.completed":
            session_obj = data_object
            # Cram Kit one-time purchases (metadata product=cram_kit)
            # are fulfilled by cram_kit.py; everything else is a
            # subscription checkout. Lazy import: cram_kit imports this
            # module, so a top-level import back would be circular.
            import cram_kit

            if cram_kit.record_checkout_completed(session_obj):
                return {"received": True}
            user_id = (session_obj.get("metadata") or {}).get("user_id")
            sub_id = session_obj.get("subscription")
            if user_id and sub_id:
                sub = stripe.Subscription.retrieve(sub_id)
                _sync_from_subscription(user_id, sub, event_created)
                applied_sub_id = sub_id
            else:
                log.warning("checkout.session.completed without user_id/subscription metadata")
        elif etype in ("customer.subscription.updated", "customer.subscription.deleted"):
            sub = data_object
            user_id = (sub.get("metadata") or {}).get("user_id")
            if not user_id:
                # Fall back to the customer mapping when metadata is absent.
                with db.SessionLocal() as s:
                    row = (
                        s.query(Subscription)
                        .filter(Subscription.stripe_customer_id == sub["customer"])
                        .first()
                    )
                    user_id = row.user_id if row else None
            if user_id:
                _sync_from_subscription(user_id, sub, event_created)
                applied_sub_id = sub["id"]
            else:
                # Deterministically unprocessable: no row to attach this
                # subscription to. Acknowledge (retrying would not help)
                # and leave the trace in the logs.
                log.warning("subscription event for unknown customer %s", sub.get("customer"))
        elif etype == "charge.refunded":
            # A Cram Kit charge (matched by payment intent) is revoked
            # by cram_kit.py; anything else is a subscription charge.
            # Lazy import, as above.
            import cram_kit

            if not cram_kit.handle_charge_refunded(data_object):
                # No subscription id on the event itself — the invoice lookup
                # inside _revoke_for_refund finds it, and the status guard there
                # keeps a stale refund from revoking a resubscription.
                applied_sub_id = _revoke_for_refund(stripe, data_object)
        elif etype in ("refund.created", "refund.updated"):
            applied_sub_id = _handle_refund_event(stripe, data_object)
        elif etype == "refund.failed":
            log.warning("refund %s failed (charge=%s amount=%s); access unchanged",
                        data_object.get("id"), _id_of(data_object.get("charge")),
                        data_object.get("amount"))
        elif etype in ("charge.dispute.funds_withdrawn",
                       "charge.dispute.funds_reinstated"):
            log.info("dispute %s %s amount=%s; access unchanged",
                     data_object.get("id"), etype, data_object.get("amount"))
        elif etype in ("charge.dispute.created", "charge.dispute.updated",
                       "charge.dispute.closed"):
            applied_sub_id = _handle_dispute_event(
                stripe, etype, data_object, event_created)
        # Other event types are acknowledged and ignored.
        if event_id and applied_sub_id:
            _record_processed_event(event_id, applied_sub_id, etype, event_created)
    except HTTPException:
        raise
    except Exception:
        log.exception("webhook handler failed for event %s", etype)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Webhook handler failed; Stripe will retry.",
        )
    return {"received": True}
