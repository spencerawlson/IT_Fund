from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

import asyncio
import logging
import os

log = logging.getLogger(__name__)
#The AI Tutor
import ai_tutor

# Interactive API docs (/docs, /redoc, /openapi.json) are OFF by default in
# every environment: on 2026-12-26 they were public in production, exposing
# the full 159-path API map to anyone. Local development can opt in with
# ENABLE_API_DOCS=1; production refuses to boot with it set, same fail-fast
# pattern as COOKIE_INSECURE / ALLOW_DEV_LOGIN below. Fail-closed on purpose:
# docs stay off even if APP_ENV is ever missing from the production env file.
_IS_PRODUCTION = os.environ.get("APP_ENV", "development").lower() == "production"
if _IS_PRODUCTION and os.environ.get("ENABLE_API_DOCS") == "1":
    raise RuntimeError("ENABLE_API_DOCS=1 is refused when APP_ENV=production.")
_API_DOCS_ENABLED = os.environ.get("ENABLE_API_DOCS") == "1"

app = FastAPI(
    title="ITFund Auth API",
    version="0.1.0",
    docs_url="/docs" if _API_DOCS_ENABLED else None,
    redoc_url="/redoc" if _API_DOCS_ENABLED else None,
    openapi_url="/openapi.json" if _API_DOCS_ENABLED else None,
)

# Allowed browser origins come from APP_ORIGINS (comma-separated); defaults cover local dev.
# In production the frontend is same-origin via the /api rewrite, so this mainly covers dev and any
# explicitly trusted origins. Credentials require an explicit list, never "*".

_origins = [o.strip() for o in os.environ.get("APP_ORIGINS", "http://localhost:5173,http://localhost:5188").split(",") if o.strip()]
# The Capacitor iOS/Android apps serve the bundled frontend from these fixed origins and call the
# API cross-origin, so they are always allowed regardless of APP_ORIGINS.
NATIVE_APP_ORIGINS = ["capacitor://localhost", "https://localhost"]
_origins += [o for o in NATIVE_APP_ORIGINS if o not in _origins]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # The API echoes the server-signed guest id in the `X-RTC-Guest`
    # response header (see auth/deps.py resolve_visitor_id) so the native
    # apps — which can't keep the guest cookie cross-site — can read it and
    # send it back. Browsers only expose non-safelisted response headers
    # when they are listed here.
    expose_headers=["X-RTC-Guest"],
)

# Authlib stores the OAuth state/nonce in a signed session cookie during the login round-trip.
from starlette.middleware.sessions import SessionMiddleware  # noqa: E402

# Boot-time config guards. A missing SESSION_SECRET is never silently
# papered over: the app refuses to boot unless the secret is explicitly set,
# or the operator explicitly opts into the insecure dev default with
# ALLOW_DEV_SECRET=1 (local development only — never in production). The old
# published dev literal is refused even when explicitly configured: it is in
# the public repo, so anyone who read it could forge the signed OAuth
# state/nonce cookie.
DEV_SESSION_SECRET = "dev-insecure-session-secret-change-me"

_session_secret = os.environ.get("SESSION_SECRET")
if _session_secret == DEV_SESSION_SECRET:
    raise RuntimeError(
        "SESSION_SECRET must not be the published dev default "
        "(dev-insecure-session-secret-change-me). Generate a real secret."
    )
if not _session_secret:
    if os.environ.get("ALLOW_DEV_SECRET") == "1":
        log.warning(
            "SESSION_SECRET is not set and ALLOW_DEV_SECRET=1 is present: "
            "booting with the insecure dev default. Never use this outside "
            "local development."
        )
        _session_secret = DEV_SESSION_SECRET
    else:
        raise RuntimeError(
            "SESSION_SECRET must be set. For local development only, set "
            "ALLOW_DEV_SECRET=1 to use the insecure dev default."
        )

# COOKIE_INSECURE=1 strips Secure from every cookie (session, admin, OAuth
# state). Refuse it in production, same fail-fast pattern as SESSION_SECRET.
if (
    os.environ.get("APP_ENV", "development").lower() == "production"
    and os.environ.get("COOKIE_INSECURE") == "1"
):
    raise RuntimeError("COOKIE_INSECURE=1 is refused when APP_ENV=production.")

# ALLOW_DEV_LOGIN=1 is a dev-only backdoor (see auth/router.py dev_login).
# Refuse it in production even though the docs already say never to set it.
if (
    os.environ.get("APP_ENV", "development").lower() == "production"
    and os.environ.get("ALLOW_DEV_LOGIN") == "1"
):
    raise RuntimeError("ALLOW_DEV_LOGIN=1 is refused when APP_ENV=production.")

# The OAuth state cookie must survive Apple's authorize response, which is a
# cross-site form POST (response_mode=form_post). A SameSite=Lax cookie is
# withheld on that POST, so the callback arrived with an empty session and
# the state check failed ("Sign-in didn't complete") — while Google/GitHub,
# which redirect back with a GET, worked. SameSite=None keeps the cookie on
# the POST; it requires Secure, so it is only used when the cookie is Secure
# (production). Local http dev keeps Lax: browsers reject SameSite=None
# without Secure, and dev cannot complete a real Apple round-trip anyway.
# The cookie holds OAuth transient state only (Authlib state/nonce,
# apple_state, post_login_next, native_challenge) — never authentication;
# the real session is the separate DB-backed rtc_session cookie.
_session_secure = os.environ.get("COOKIE_INSECURE") != "1"
app.add_middleware(
    SessionMiddleware,
    secret_key=_session_secret,
    same_site="none" if _session_secure else "lax",
    https_only=_session_secure,
)

# Create database tables on startup (idempotent). In production the schema is owned by
# Alembic migrations (backend/alembic/versions), applied at startup below; create_all is
# only a dev/test convenience and never runs against the production database.
import db  # noqa: E402

IS_PRODUCTION = _IS_PRODUCTION

if not IS_PRODUCTION:
    db.init_db()


# Stable key for the migration advisory lock below (any fixed 64-bit int).
_MIGRATION_LOCK_KEY = 7271700107


def _run_migrations() -> None:
    """Apply Alembic migrations to head, serialized so multiple uvicorn workers can't race.

    Every worker runs this in its startup lifespan. Without coordination, two workers call
    `alembic upgrade head` concurrently against Postgres, collide applying the same revision, and one
    crashes — which takes the whole service down (a real outage we hit). A session-level advisory
    lock lets exactly one worker apply the migration while the others wait; by the time they acquire
    the lock the schema is already at head, so their upgrade is a no-op. SQLite (dev/tests) has no
    advisory locks and no multi-worker races, so it upgrades directly.
    """
    from pathlib import Path

    from alembic import command
    from alembic.config import Config

    cfg = Config(str(Path(__file__).with_name("alembic.ini").resolve()))
    url = os.environ.get("DATABASE_URL") or db.DEFAULT_URL
    if not url.startswith("postgres"):
        command.upgrade(cfg, "head")
        return
    # uvicorn --workers N runs this lifespan in *every* worker. With a pending
    # migration, the workers race to apply it concurrently; on 2026-10-07 the
    # loser crashed startup ("Child process failed to start, stopping the
    # parent process"), taking the whole backend down behind a healthy tunnel
    # (Cloudflare 502). A session-level advisory lock serializes the workers:
    # the loser waits, then finds nothing left to apply. The lock releases on
    # disconnect, so a crashed worker can't wedge it.
    from sqlalchemy import create_engine, text

    engine = create_engine(url)
    try:
        with engine.connect() as conn:
            conn.execute(text(f"SELECT pg_advisory_lock({_MIGRATION_LOCK_KEY})"))
            try:
                command.upgrade(cfg, "head")
            finally:
                conn.execute(text(f"SELECT pg_advisory_unlock({_MIGRATION_LOCK_KEY})"))
    finally:
        engine.dispose()


from contextlib import asynccontextmanager  # noqa: E402

#: How often the periodic lab reaper sweeps (Phase 0 lab-hours launch
#: gate). Five minutes bounds the lazy-expiry cost leak — a container
#: past its expiry lives at most one interval past it — while keeping
#: the sweep cheap (it only touches expired sessions and stale rows).
LAB_REAPER_INTERVAL_SECONDS = 300


async def _reap_lab_containers_once() -> int:
    """One periodic lab reaper sweep. Returns in-memory sessions destroyed.

    Three idempotent steps, each guarded so one failure never blocks the
    others: (1) destroy expired in-memory sessions (which finalizes their
    usage rows via labs.sessions), (2) close stale usage rows whose
    session already expired while this process was down, (3) reap
    orphaned Docker containers the process no longer tracks (labeled +
    age-gated, same call the lifespan already makes at startup).
    """
    reaped = 0
    try:
        from labs.sessions import service as _lab_service

        reaped = await _lab_service.cleanup_expired()
    except Exception:
        log.exception("periodic lab expiry sweep failed")
    try:
        from labs import usage as _lab_usage

        stale = _lab_usage.finalize_stale_rows()
        if stale:
            log.info("finalized %d stale lab usage rows", stale)
    except Exception:
        log.exception("stale lab usage sweep failed")
    try:
        from labs.sessions import service as _lab_service

        _docker = _lab_service._providers.get("docker")
        if _docker is not None and hasattr(_docker, "reap_orphans"):
            orphans = await _docker.reap_orphans()
            if orphans:
                log.warning("reaped %d orphaned lab containers", orphans)
    except Exception:
        log.exception("periodic lab orphan reaper failed")
    return reaped


def _erase_ended_classes() -> None:
    """Privacy retention for school classes (school.KEEP_AFTER_END)."""
    try:
        import school

        erased = school.erase_ended_classes()
        if erased:
            log.info("erased %d memberships and teacher emails of ended classes", erased)
    except Exception:
        log.exception("ended class erasure failed")


async def _lab_reaper_loop(interval_seconds: float = LAB_REAPER_INTERVAL_SECONDS) -> None:
    """Run the lab reaper forever, until the lifespan cancels it.

    An in-process interval task, not an external cron: no scheduler
    exists today, and the sweep only needs this process's own memory
    (in-memory sessions) plus the provider it already holds. With
    --workers 1 (the standing config) exactly one task runs; every step
    is idempotent, so a future multi-worker setup would only double-sweep
    harmlessly.
    """
    while True:
        await asyncio.sleep(interval_seconds)
        await _reap_lab_containers_once()
        _erase_ended_classes()


@asynccontextmanager
async def lifespan(app):
    if IS_PRODUCTION:
        _run_migrations()
    # Founding-membership places: re-derive them from the Stripe rows and
    # manual grants (the first run gives every existing member their place;
    # later runs repair anything a missed webhook left behind).
    try:
        import enrollment

        enrollment.reconcile()
    except Exception:
        log.exception("enrollment reconcile failed on startup")
    # Sweep orphaned lab containers: _sessions is in-memory, so a restart leaves
    # containers no worker tracks. Labeled + age-gated, so this is safe to run
    # in every worker (idempotent).
    try:
        from labs.sessions import service as _lab_service

        _docker = _lab_service._providers.get("docker")
        if _docker is not None:
            _reaped = await _docker.reap_orphans()
            if _reaped:
                log.warning("reaped %d orphaned lab containers on startup", _reaped)
    except Exception:
        log.exception("lab orphan reaper failed on startup")
    # Periodic lab reaper (Phase 0 launch gate): destroy containers past
    # their expiry and finalize their usage rows every few minutes.
    reaper_task = asyncio.create_task(_lab_reaper_loop())
    yield
    reaper_task.cancel()
    try:
        await reaper_task
    except asyncio.CancelledError:
        pass


app.router.lifespan_context = lifespan

# The AI tutor answers on both /ai/* and /api/ai/*, so it works whether or not the
# hosting layer strips the /api prefix before forwarding.
app.include_router(ai_tutor.router)
app.include_router(ai_tutor.router, prefix="/api")

# Interactive labs (Phase 1: simulation-only mock provider). Mounted on both prefixes like the
# tutor, so it works whether or not the hosting layer strips /api.
from labs.api import router as labs_router  # noqa: E402  (after app is created)

app.include_router(labs_router)
app.include_router(labs_router, prefix="/api")

# Cyber Missions (vertical slice: op-broken-shield over net-acl-001). Mounted
# on both prefixes like the labs router, so /api/missions/* works behind the
# /api rewrite.
from missions import router as missions_router  # noqa: E402

app.include_router(missions_router)
app.include_router(missions_router, prefix="/api")

# OAuth accounts (C3.2). Both prefixes, so /api/auth/* works behind the /api rewrite.
from auth.router import router as auth_router  # noqa: E402

app.include_router(auth_router)
app.include_router(auth_router, prefix="/api")

# Server-side progress (C3.3).
from progress_api import router as progress_router  # noqa: E402

app.include_router(progress_router)
app.include_router(progress_router, prefix="/api")

# Entitled content API (P0-1 remediation): premium lesson bodies, card answers,
# module notes and exam questions are served here only after an entitlement
# check — they no longer ship in the public JS bundle. Both prefixes like the
# other routers, so /api/content/* works behind the /api rewrite.
from content import router as content_router  # noqa: E402

app.include_router(content_router)
app.include_router(content_router, prefix="/api")

# Stripe subscription billing. Both prefixes like the other routers, so
# /api/billing/* works behind the /api rewrite.
from billing import router as billing_router  # noqa: E402

app.include_router(billing_router)
app.include_router(billing_router, prefix="/api")

# CISSP Exam Cram Kit store (one-time $9.99 PDF). Its routes live under
# /billing/cram-kit*, so both prefixes like billing itself.
from cram_kit import router as cram_kit_router  # noqa: E402

app.include_router(cram_kit_router)
app.include_router(cram_kit_router, prefix="/api")

# Admin panel (Spencer-only, password-gated). Both prefixes like the other
# routers, so /api/admin/* works behind the /api rewrite.
from admin import router as admin_router  # noqa: E402

app.include_router(admin_router)
app.include_router(admin_router, prefix="/api")

# School classes: join links for students, class management for the admin.
from school import router as school_router  # noqa: E402

app.include_router(school_router)
app.include_router(school_router, prefix="/api")

# Public site stats (seats counter on the landing page). No auth: the count
# and cap are public information. Both prefixes like the other routers, so
# /api/public/seats works behind the /api rewrite.
from public import router as public_router  # noqa: E402

app.include_router(public_router)
app.include_router(public_router, prefix="/api")

# Learner reviews (submission only — the public listing is in public.py and
# moderation in admin.py). Both prefixes like the other routers, so
# /api/reviews works behind the /api rewrite.
from reviews import router as reviews_router  # noqa: E402

app.include_router(reviews_router)
app.include_router(reviews_router, prefix="/api")

# Character voices (Cyber Missions Phase 2 — Cypher first) and Cypher
# analytics. Both prefixes like the other routers, so /api/voice/* and
# /api/analytics/* work behind the /api rewrite.
from voice import router as voice_router  # noqa: E402
from analytics import router as analytics_router  # noqa: E402

app.include_router(voice_router)
app.include_router(voice_router, prefix="/api")
app.include_router(analytics_router)

# Self-service account deletion (Guideline 5.1.1(v)). Both prefixes like
# the other routers, so DELETE /api/account works behind the /api rewrite.
from account import router as account_router  # noqa: E402

app.include_router(account_router)
app.include_router(account_router, prefix="/api")
app.include_router(analytics_router, prefix="/api")

# In-app purchases (Guideline 3.1.1, StoreKit 2 direct). Both prefixes
# like the other routers, so POST /api/iap/verify and the App Store
# Server Notifications endpoint /api/iap/notifications work behind the
# /api rewrite.
from iap_routes import router as iap_router  # noqa: E402

app.include_router(iap_router)
app.include_router(iap_router, prefix="/api")

from welcome import router as welcome_router  # noqa: E402

app.include_router(welcome_router)
app.include_router(welcome_router, prefix="/api")

# ---- routes ----
@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/health/db")
def health_db():
    try:
        db.ping()
        return {"db": "ok"}
    except Exception:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="database unavailable")


@app.get("/health/ready")
def health_ready():
    """Readiness for monitors (audit 2026-12-21, D-101): process up AND
    database answering. This is the URL external uptime monitoring and
    deploy/healthcheck.sh poll; /health alone only proves the process
    answers, which stays true behind a dead database. Failure detail is
    logged server-side, never returned to the caller."""
    try:
        db.ping()
    except Exception:
        log.warning("health/ready: database ping failed")
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="not ready")
    return {"status": "ok", "db": "ok"}
