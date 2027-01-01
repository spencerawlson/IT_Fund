"""ORM models for accounts and progress (C3).

Decisions (docs/ACCOUNTS_PLAN.md): OAuth-only sign-in (optional), store the provider-verified
email, and auto-merge a Google and GitHub login when both verified emails match. Sessions are a
random id whose *hash* is stored, so a leaked row can't be used as a cookie.
"""
from __future__ import annotations

import secrets
from datetime import datetime, timezone

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Index, Integer, JSON, String, Text, UniqueConstraint, false, text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


def _uuid() -> str:
    return secrets.token_hex(16)


def _now() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    display_name: Mapped[str] = mapped_column(String(120), default="")
    avatar_url: Mapped[str | None] = mapped_column(String(512), nullable=True)
    # Provider-verified email. Stored to enable safe auto-merge; set from a verified claim,
    # or entered by Spencer in the admin for a manually enrolled customer (see ManualGrant)
    # — the first provider-verified sign-in with that email merges into that row
    # (see auth/identity.py).
    email: Mapped[str | None] = mapped_column(String(320), nullable=True, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    # Ventoryn campaign attribution: the vtn_ tag from the first signed
    # link that brought this visitor in (see backend/billing.py). First
    # touch only — never overwritten. None for the vast majority of users.
    attribution_tag: Mapped[str | None] = mapped_column(String(128), nullable=True)
    # When that tag was captured (UTC). The 30-day attribution window
    # (decision D3) is enforced server-side from this timestamp; a tag
    # older than 30 days no longer attributes a checkout and may be
    # replaced by a fresh capture. None on legacy rows from before this
    # column existed — those are treated as fresh (see billing.py).
    attribution_captured_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    identities: Mapped[list["Identity"]] = relationship(back_populates="user", cascade="all, delete-orphan")


class Identity(Base):
    __tablename__ = "identities"
    __table_args__ = (UniqueConstraint("provider", "provider_subject", name="uq_provider_subject"),)

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    provider: Mapped[str] = mapped_column(String(20))  # "google" | "github"
    provider_subject: Mapped[str] = mapped_column(String(255))  # the provider's stable user id
    email: Mapped[str | None] = mapped_column(String(320), nullable=True)
    email_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)

    user: Mapped[User] = relationship(back_populates="identities")


class AuthSession(Base):
    __tablename__ = "auth_sessions"

    # Only the hash of the session id is stored; the raw id lives solely in the cookie.
    id_hash: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    last_seen_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))


class NativeAuthCode(Base):
    """One-time code handing a finished OAuth login from the system browser to the native app.

    The app deep link carries only the code; redeeming it also needs the PKCE verifier the app kept,
    so an app that intercepts the link cannot use it. Only the code's hash is stored, it lives
    60 seconds and is deleted on first use.
    """
    __tablename__ = "native_auth_codes"

    code_hash: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    code_challenge: Mapped[str] = mapped_column(String(128))
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))


class MagicLinkToken(Base):
    """One-time email sign-in token (auth/magic.py): hash only, 15-min expiry,
    deleted on any redemption attempt."""
    __tablename__ = "magic_link_tokens"

    token_hash: Mapped[str] = mapped_column(String(64), primary_key=True)
    email: Mapped[str] = mapped_column(String(320), index=True)
    next_path: Mapped[str | None] = mapped_column(String(128), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))


class Progress(Base):
    __tablename__ = "progress"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    state: Mapped[dict] = mapped_column(JSON, default=dict)
    version: Mapped[int] = mapped_column(Integer, default=0)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, onupdate=_now)


class LabCompletion(Base):
    """One completed interactive-lab run, for signed-in learners.

    Written when a lab session completes (see labs/api.py). One row per session —
    the (user_id, session_id) unique constraint makes repeat validations idempotent.
    Guests keep history in the browser only (see src/lib/labProgress.js).
    Feeds GET /api/labs/history, which the lab progress page aggregates into
    per-lab completions and best/last times.
    """
    __tablename__ = "lab_completions"
    __table_args__ = (
        UniqueConstraint("user_id", "session_id", name="uq_lab_completion_session"),
    )

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    lab_id: Mapped[str] = mapped_column(String(128), index=True)
    session_id: Mapped[str] = mapped_column(String(64))
    duration_seconds: Mapped[int] = mapped_column(Integer)
    completed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, index=True)
    # L-01 provenance: True when the completion rests on client attestation
    # ("I did this" findings POSTed by the learner) rather than server-side
    # evidence from exec. Docker labs can only complete that way today (their
    # exec returns no findings); mock-lab completions are always evidenced.
    attested: Mapped[bool] = mapped_column(Boolean, default=False)


class Subscription(Base):
    """One row per user tracking their subscription state, from Stripe or
    from the App Store — one row, two sources of truth, `provider` says
    which one last wrote it.

    Written by the Stripe webhook (see billing.py) and by the Apple
    transaction verifier (see iap.py) — never trust client input for
    subscription status. `status` mirrors the provider's subscription
    status ("active", "trialing", "past_due", "canceled", "expired", ...).
    A user counts as subscribed when status is "active" or "trialing"
    (see billing.is_subscribed), or when status is "past_due" and the
    7-day grace from `past_due_since` has not expired.

    Apple rows: `stripe_customer_id` is NULL (there is no Stripe customer),
    `provider` is "apple", and the apple_* columns carry the latest
    verified transaction. A Stripe row keeps its Stripe fields when an
    Apple purchase later flips the provider — the Stripe subscription is
    still real and still needs cancelling at account deletion.
    """
    __tablename__ = "subscriptions"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    stripe_customer_id: Mapped[str | None] = mapped_column(String(64), unique=True, index=True, nullable=True)
    stripe_subscription_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    status: Mapped[str] = mapped_column(String(32), default="incomplete")
    # Which provider last wrote this row: "stripe" (default, all rows
    # written before IAP) or "apple". The entitlement check is
    # provider-agnostic (status + period end); the UI reads this to route
    # "Manage subscription" to the Stripe portal or to iOS Settings.
    provider: Mapped[str] = mapped_column(String(16), default="stripe")
    # Latest verified Apple transaction (NULL for Stripe-only rows).
    # original_transaction_id is stable across renewals of one subscription
    # and is how server notifications find the account to update.
    apple_original_transaction_id: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
    apple_transaction_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    apple_product_id: Mapped[str | None] = mapped_column(String(128), nullable=True)
    # Stripe billing-period anchors, in UTC. current_period_end is what the
    # billing sync already stored; current_period_start is the matching
    # start anchor the lab-hours meter needs to compute the current window
    # (added by the Phase 0 lab-hours migration). Legacy rows written
    # before it existed have NULL here; the meter falls back to a 31-day
    # window ending at current_period_end.
    current_period_start: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    current_period_end: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    # When the subscription went past_due (webhook-set, see billing.py).
    # The 7-day past_due grace is anchored here — never at
    # current_period_end, which Stripe advances to the end of the new
    # (unpaid) period on a failed renewal. NULL unless status is past_due.
    past_due_since: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    # True when the subscriber cancelled but keeps access until
    # current_period_end (Stripe cancel_at_period_end, set in-app or in
    # the Customer Portal; synced from every subscription webhook).
    # Status stays "active" until the period ends, so without this flag
    # the account page would wrongly say the plan renews.
    cancel_at_period_end: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, onupdate=_now)


class ManualGrant(Base):
    """One admin-granted paid-access grant per user (in-person enrollment).

    Recorded distinctly from Stripe state: the `subscriptions` table is written
    only by the Stripe webhook and is never touched by manual enrollment
    (see billing.py). A grant is active while `revoked_at` is NULL; revoking
    sets `revoked_at` (never deletes the row) so the record of who/when/why
    survives. `billing.is_subscribed` treats an active grant as paid access —
    the same check that gates premium content, labs, missions, voice and the
    tutor — so a grant lasts until Spencer revokes it, even if a Stripe
    subscription is added or cancelled later.
    """
    __tablename__ = "manual_grants"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    note: Mapped[str] = mapped_column(String(500), default="")
    granted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    revoked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    revoked_note: Mapped[str | None] = mapped_column(String(500), nullable=True)


class SchoolClass(Base):
    """A class sold to a school: seats and an end date (see school.py).

    Members have paid access while `ends_at` is in the future
    (billing.active_school_classes), so moving `ends_at` extends or ends the
    whole class at once. School seats are separate from the founding places in
    enrollment.py: they use neither the paid nor the complimentary capacity.
    """
    __tablename__ = "school_classes"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    school_name: Mapped[str] = mapped_column(String(120))
    class_name: Mapped[str] = mapped_column(String(120))
    seats: Mapped[int] = mapped_column(Integer)
    ends_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    join_code: Mapped[str] = mapped_column(
        String(32), unique=True, default=lambda: secrets.token_urlsafe(16))
    # Who may open the teacher page: the account with this provider-verified email.
    teacher_email: Mapped[str | None] = mapped_column(String(320), nullable=True)
    # The AI tutor and the voices each stay off until the school approves them.
    ai_enabled: Mapped[bool] = mapped_column(Boolean, default=False)
    voice_enabled: Mapped[bool] = mapped_column(Boolean, default=False, server_default=false())
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class SchoolMember(Base):
    """One student in one class. `joined_at` is also when they agreed that
    their teacher can see their study progress. Leaving deletes the row."""
    __tablename__ = "school_members"

    class_id: Mapped[str] = mapped_column(ForeignKey("school_classes.id", ondelete="CASCADE"), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True, index=True)
    joined_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class CramKitPurchase(Base):
    """One paid CISSP Exam Cram Kit purchase (one-time $9.99, see cram_kit.py).

    Written ONLY by the Stripe webhook (checkout.session.completed with
    metadata product="cram_kit") — client input is never trusted for the
    download gate. One row per Checkout Session: `stripe_session_id` is
    unique, so a redelivered webhook upserts instead of duplicating.
    `status` is "paid" or "refunded"; a full refund (charge.refunded,
    matched by `stripe_payment_intent_id`) flips it to "refunded" and
    the download gate closes again. Partial refunds change nothing,
    mirroring the subscription policy in billing.py. A refunded row is
    never flipped back to "paid" by a redelivered checkout event.
    """
    __tablename__ = "cram_kit_purchases"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    stripe_session_id: Mapped[str] = mapped_column(String(255), unique=True)
    stripe_payment_intent_id: Mapped[str | None] = mapped_column(String(255), unique=True, nullable=True)
    amount_total: Mapped[int | None] = mapped_column(Integer, nullable=True)
    currency: Mapped[str | None] = mapped_column(String(8), nullable=True)
    status: Mapped[str] = mapped_column(String(16), default="paid", index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, onupdate=_now)


class ProcessedWebhookEvent(Base):
    """One row per Stripe webhook event id actually applied (see billing.py).

    Idempotency: a redelivered event id is acknowledged without
    re-applying. Ordering: `event_created` per subscription is compared
    against the last-applied event, so a delayed older event cannot
    overwrite newer state. Only events that changed subscription state
    are recorded; ignored event types and deterministically
    unprocessable events leave no row.
    """
    __tablename__ = "processed_webhook_events"

    stripe_event_id: Mapped[str] = mapped_column(String(255), primary_key=True)
    stripe_subscription_id: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
    event_type: Mapped[str] = mapped_column(String(64))
    event_created: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    processed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class ProcessedAppleNotification(Base):
    """One row per App Store Server Notification UUID actually applied
    (see iap.py).

    Idempotency: Apple retries notification deliveries, so a redelivered
    notificationUUID is acknowledged without re-applying. `user_id` is
    NULL when the notification arrived for an original transaction no
    account had linked yet (the user bought but never opened the app to
    sync); the row is still recorded so the retry does not re-apply.
    """
    __tablename__ = "processed_apple_notifications"

    notification_uuid: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[str | None] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), nullable=True, index=True)
    original_transaction_id: Mapped[str | None] = mapped_column(String(64), nullable=True, index=True)
    notification_type: Mapped[str] = mapped_column(String(64))
    processed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LabUsageEvent(Base):
    """Phase 0 lab-hours ledger (shadow mode: measure, don't charge).

    One row per Docker lab session for a signed-in subscriber. The row is
    written at session start and finalized at termination (destroy / expire
    / complete). billed_seconds = ceil(min(ended_at, expires_at) - started_at
    to the started minute), computed by labs.usage.billed_seconds. Guests
    and the showcase lab (py-basics-001) write no rows. No backfill: usage
    starts at launch. Restart-orphaned rows are never finalized and stay
    unbilled — labs.usage.finalize_stale_rows closes rows whose session
    expired while the process was down, at the reaper's sweep.
    """
    __tablename__ = "lab_usage_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    session_id: Mapped[str] = mapped_column(String(64), unique=True)
    lab_id: Mapped[str] = mapped_column(String(64), index=True)
    provider: Mapped[str] = mapped_column(String(16), default="docker")
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    ended_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    billed_seconds: Mapped[int | None] = mapped_column(Integer, nullable=True)
    # Billing-period window fixed at session start; the meter sums rows whose
    # period window matches the current window.
    period_start: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    period_end: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class LabSession(Base):
    """Durable interactive-lab session row, exactly as created by
    migration b7f3a1c9d2e4.

    No code uses this ORM model yet — it exists so Alembic autogenerate
    sees the table the migration created instead of wanting to drop it.
    `owner_id` is intentionally NOT a foreign key: most lab users are
    anonymous guests with no `users` row.
    """
    __tablename__ = "lab_sessions"

    id: Mapped[str] = mapped_column(String(48), primary_key=True)
    lab_id: Mapped[str] = mapped_column(String(64), index=True)
    owner_id: Mapped[str] = mapped_column(String(128), index=True)
    status: Mapped[str] = mapped_column(String(16))
    environment_id: Mapped[str] = mapped_column(String(128))
    provider: Mapped[str] = mapped_column(String(16))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    started_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    progress: Mapped[dict] = mapped_column(JSON)
    validation_results: Mapped[dict] = mapped_column(JSON)
    findings: Mapped[dict] = mapped_column(JSON)


class AdminSession(Base):
    """One admin-panel session (see admin_auth.py). Only the hash of the
    session token is stored, like auth_sessions. `user_id` is the admin's own
    account (per-admin sign-in + MFA since 2026-11-23); rows from the old
    shared-password gate have none and are no longer accepted.
    """
    __tablename__ = "admin_sessions"

    id_hash: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[str | None] = mapped_column(String(32), nullable=True, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    last_seen_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))


class AiTutorCall(Base):
    """One AI tutor call, append-only. Written by ai_tutor._log_call for every
    call that passes auth + rate limiting — success, cached answer, or upstream
    error. cost_usd is computed from the explicit MODEL_PRICES table in
    ai_tutor.py; None means the model has no listed price (shown as "unknown"),
    0.0 means a cached answer (no new spend). No call history exists before
    this table ships.
    """
    __tablename__ = "ai_tutor_calls"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    mode: Mapped[str] = mapped_column(String(32))
    model: Mapped[str] = mapped_column(String(64))
    prompt_tokens: Mapped[int | None] = mapped_column(Integer, nullable=True)
    completion_tokens: Mapped[int | None] = mapped_column(Integer, nullable=True)
    cost_usd: Mapped[float | None] = mapped_column(Float, nullable=True)
    cached: Mapped[bool] = mapped_column(Boolean, default=False)
    error: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, index=True)


def _mission_attempt_id() -> str:
    return "att-" + secrets.token_hex(12)


class MissionAttempt(Base):
    """One Cyber Mission attempt (op-broken-shield vertical slice).

    Written by backend/missions.py. `user_id` is intentionally NOT a foreign
    key (matching lab_sessions' owner_id pattern): missions require a signed-in
    user, so a real user id is always present, but no FK constraint is enforced.
    `findings` is the versioned mission-findings schema (see
    labs/missions.py initial_findings, v1); `objectives_passed` is the list of
    objective ids passing at the last evaluation; `choices` is the
    append-only log of mission actions the learner took. `lab_session_id`
    is NULL for lab-optional decision-board missions (CISSP Phase 2).
    """
    __tablename__ = "mission_attempts"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_mission_attempt_id)
    user_id: Mapped[str] = mapped_column(String(32), index=True)
    mission_id: Mapped[str] = mapped_column(String(64), index=True)
    definition_version: Mapped[int] = mapped_column(Integer)
    lab_session_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    status: Mapped[str] = mapped_column(String(32), default="in_progress")
    score: Mapped[int | None] = mapped_column(Integer, nullable=True)
    objectives_passed: Mapped[list] = mapped_column(JSON, default=list)
    choices: Mapped[list] = mapped_column(JSON, default=list)
    findings: Mapped[dict] = mapped_column(JSON, default=dict)
    xp_awarded: Mapped[int] = mapped_column(Integer, default=0)
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class VoiceCall(Base):
    """One ElevenLabs character-voice generation (or fallback), append-only.
    Written by backend/voice.py for every POST /voice/speak that passes auth
    + rate limiting — generated, cached, fallback, or upstream error.
    cost_usd is None ("unknown"): ElevenLabs pricing is plan-dependent and
    no list price is asserted here — see voice.py. chars + model let the
    cost be computed from the account's own plan. No audio and no text is
    stored: the cache lives on disk, keyed by hash, and the request text is
    never persisted (see voice.py)."""
    __tablename__ = "voice_calls"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    character: Mapped[str] = mapped_column(String(32))  # "cypher" | "sentinel" | "patch"
    model: Mapped[str] = mapped_column(String(64))
    chars: Mapped[int] = mapped_column(Integer)
    cost_usd: Mapped[float | None] = mapped_column(Float, nullable=True)
    cached: Mapped[bool] = mapped_column(Boolean, default=False)
    error: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, index=True)


class CypherEvent(Base):
    """One Cypher interaction event, append-only. Written by
    backend/analytics.py from POST /analytics/events. Counts and timings
    only — never conversation content, never free text: `meta` holds small
    ids/flags (mission_id, lesson_id, objective_id) and is validated
    server-side. The lesson-to-mission conversion, mission starts /
    completions / completion time come from mission_attempts (started_at,
    completed_at, status); tutor cost from ai_tutor_calls; voice usage from
    voice_calls — this table only adds the UI interactions those tables
    cannot see."""
    __tablename__ = "cypher_events"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    event: Mapped[str] = mapped_column(String(48), index=True)
    mission_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    lesson_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    meta: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, index=True)


class EnrollmentSettings(Base):
    """The founding-membership capacity settings: always exactly one row (id 1).

    `paid_capacity` is the number of paying memberships (online + in person)
    that can hold a place at once (10,000 at launch). Complimentary
    memberships never use those places (Spencer, 2026-11-18): they have their
    own `comp_capacity`. The row is also the lock that serializes place
    allocation (SELECT ... FOR UPDATE on Postgres, see enrollment.py).
    """
    __tablename__ = "enrollment_settings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    paid_capacity: Mapped[int] = mapped_column(Integer, default=10000)
    comp_capacity: Mapped[int] = mapped_column(Integer, default=100)
    # How long a started Stripe checkout holds a place before it lapses.
    reservation_minutes: Mapped[int] = mapped_column(Integer, default=60)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, onupdate=_now)


class MembershipAllocation(Base):
    """One membership place held by one user (see enrollment.py).

    `status`: "reserved" (a Stripe checkout in progress; lapses at
    `reserved_until`), "active" (paid access, or a complimentary grant), or
    "released" (access ended; the place went back to the pool). A user holds
    at most ONE open (non-released) allocation — enforced by the partial
    unique index below — so a renewal, a duplicate webhook, or a retried
    checkout can never take a second place. Released rows are never deleted:
    they are the history of who held a place and why it was freed.
    """
    __tablename__ = "membership_allocations"
    __table_args__ = (
        Index(
            "uq_membership_allocation_open_per_user",
            "user_id",
            unique=True,
            postgresql_where=text("status <> 'released'"),
            sqlite_where=text("status <> 'released'"),
        ),
    )

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    kind: Mapped[str] = mapped_column(String(16))  # "paid" | "complimentary"
    source: Mapped[str] = mapped_column(String(16))  # "stripe" | "apple" | "manual"
    status: Mapped[str] = mapped_column(String(16), index=True)  # "reserved" | "active" | "released"
    reserved_until: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    # True when the place was granted past the capacity because access was
    # already paid for (a Stripe payment that completed after its checkout
    # reservation lapsed, or a subscriber from before capacity existed).
    over_capacity: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    activated_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    released_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    release_reason: Mapped[str | None] = mapped_column(String(200), nullable=True)


class AdminAuditLog(Base):
    """Append-only record of every administrative change (who, what, when).

    `actor` is "admin" while the panel uses the shared password; it becomes
    the admin's own account id once per-admin sign-in ships. `details` holds
    small structured before/after values — never secrets or payment data.
    """
    __tablename__ = "admin_audit_log"

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, index=True)
    actor: Mapped[str] = mapped_column(String(64))
    action: Mapped[str] = mapped_column(String(64), index=True)
    target_user_id: Mapped[str | None] = mapped_column(String(32), nullable=True, index=True)
    details: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    ip: Mapped[str | None] = mapped_column(String(64), nullable=True)


class AdminMfa(Base):
    """An admin's TOTP authenticator enrollment (see admin_auth.py).

    The shared secret is stored encrypted (`secret_enc`); `pending_secret_enc`
    holds a secret being set up until its first code is confirmed. `last_step`
    is the last accepted TOTP time step, so a code is never accepted twice.
    """
    __tablename__ = "admin_mfa"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    secret_enc: Mapped[str | None] = mapped_column(String(512), nullable=True)
    pending_secret_enc: Mapped[str | None] = mapped_column(String(512), nullable=True)
    enabled_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    last_step: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class Review(Base):
    """One learner review of Road to CISSP. One row per user (see
    backend/reviews.py): a re-submission updates the row in place and sends
    it back to moderation. Nothing is shown publicly until an admin approves
    it (see backend/public.py). No sensitive data is collected: rating, free
    text, and an optional display name only.
    """
    __tablename__ = "reviews"
    __table_args__ = (
        Index("ix_reviews_approved_created_at", "approved", "created_at"),
    )

    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    rating: Mapped[int] = mapped_column(Integer)
    body: Mapped[str] = mapped_column(Text)
    display_name: Mapped[str | None] = mapped_column(String(120), nullable=True)
    approved: Mapped[bool] = mapped_column(Boolean, default=False, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now, index=True)


class EmailConsent(Base):
    """Express marketing consent log (CASL/Law 25): one row per email."""
    __tablename__ = "email_consents"
    email: Mapped[str] = mapped_column(String(320), primary_key=True)
    user_id: Mapped[str | None] = mapped_column(String(32), nullable=True, index=True)
    locale: Mapped[str] = mapped_column(String(8), default="en")
    source: Mapped[str] = mapped_column(String(64), default="")
    ip: Mapped[str] = mapped_column(String(64), default="")
    consented_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)
    withdrawn_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class EmailSuppression(Base):
    __tablename__ = "email_suppressions"
    email: Mapped[str] = mapped_column(String(320), primary_key=True)
    reason: Mapped[str] = mapped_column(String(64), default="unsubscribe")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_now)


class WelcomeSend(Base):
    __tablename__ = "welcome_sends"
    __table_args__ = (UniqueConstraint("email", "step", name="uq_welcome_email_step"),)
    id: Mapped[str] = mapped_column(String(32), primary_key=True, default=_uuid)
    email: Mapped[str] = mapped_column(String(320), index=True)
    user_id: Mapped[str | None] = mapped_column(String(32), nullable=True, index=True)
    step: Mapped[int] = mapped_column(Integer)
    scheduled_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    sent_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    status: Mapped[str] = mapped_column(String(16), default="pending", index=True)
