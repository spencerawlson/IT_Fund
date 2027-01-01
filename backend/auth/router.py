"""Auth routes: OAuth login/callback, sign-out, and the current user.

Mounted at both /auth and /api/auth by main.py, so the browser-facing paths are
/api/auth/{provider}/login, /api/auth/{provider}/callback, /api/auth/logout and /api/auth/me.
"""
from __future__ import annotations

import os
import re

from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.responses import JSONResponse, RedirectResponse
from pydantic import BaseModel

import db
from auth import magic as magic_mod
from auth import native
from auth import oauth as oauth_mod
from auth.deps import bearer_token, require_user_id
from auth.identity import AccountDeletedError, OAuthIdentity, SeatsFullError, upsert_identity
from auth.sessions import COOKIE_NAME, cookie_kwargs, create_session, delete_session
from db_models import User

router = APIRouter(prefix="/auth", tags=["auth"])

PROVIDERS = {"google", "github", "apple"}
APP_ORIGIN = os.environ.get("APP_ORIGIN", "http://localhost:5188")
# Where the browser should land after OAuth. APP_ORIGIN is the API's own public
# origin (it builds the provider callback URL, which must match exactly what is
# registered with Google/GitHub). In production the app lives on a different
# origin (e.g. https://www.road2cissp.com), so the post-login redirect needs its
# own variable; it defaults to APP_ORIGIN for local dev.
FRONTEND_URL = os.environ.get("FRONTEND_URL", APP_ORIGIN)


def _check_provider(provider: str) -> None:
    if provider not in PROVIDERS or not oauth_mod.provider_configured(provider):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown or unconfigured provider.")


@router.post("/dev-login")
def dev_login():
    """Local-only owner sign-in for testing before the OAuth apps exist. Disabled unless
    ALLOW_DEV_LOGIN=1 (never set in production — main.py also refuses to boot with
    it in production), so it 404s everywhere by default. POST-only: a GET that
    creates a session is CSRF-able by construction (SameSite=lax allows
    top-level GETs cross-site)."""
    if os.environ.get("ALLOW_DEV_LOGIN") != "1":
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found.")
    try:
        with db.SessionLocal() as s:
            user = upsert_identity(s, OAuthIdentity("dev", "owner", "owner@local.dev", True, "Owner"))
            raw = create_session(s, user.id)
            s.commit()
    except AccountDeletedError:
        raise HTTPException(status_code=status.HTTP_410_GONE, detail="This account was deleted.")
    # Relative redirect on purpose: the browser resolves it against whichever dev origin it used
    # (Vite picks 5173, 5174, 5188...), so this works without matching APP_ORIGIN to the port.
    resp = RedirectResponse("/", status_code=status.HTTP_302_FOUND)
    resp.set_cookie(COOKIE_NAME, raw, **cookie_kwargs())
    return resp


@router.get("/providers")
def available_providers() -> dict:
    """Public: which OAuth providers are actually configured on this server, so the
    sign-in UI shows only buttons that work (an unconfigured provider 404s on login).
    Declared before /{provider}/login so "providers" isn't matched as a provider."""
    providers = sorted(p for p in PROVIDERS if oauth_mod.provider_configured(p))
    if magic_mod.configured():
        providers.append("email")
    import welcome as welcome_mod
    return {"providers": providers, "marketing_email": welcome_mod.configured()}


#: Where a website sign-in may return to (`?next=`): a plain path on this
#: site only — no scheme, no host, no "//" — so it can never be used as an
#: open redirect to another origin. Anything else is ignored (home page).
_SAFE_NEXT = re.compile(r"\A/(?!/)[A-Za-z0-9/_-]{0,100}\Z")


def safe_next(value: str | None) -> str | None:
    return value if isinstance(value, str) and _SAFE_NEXT.match(value) else None


class MagicLinkRequest(BaseModel):
    email: str
    locale: str = "en"
    next: str | None = None
    marketing_consent: bool = False


@router.post("/magic-link")
def request_magic_link(body: MagicLinkRequest, request: Request):
    """Email a one-time sign-in link. Always answers the same generic ok for a
    well-formed address (no account enumeration); 503 while SMTP is unconfigured
    (the UI hides the form then), 429 when rate-limited."""
    if not magic_mod.configured():
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Email sign-in is not configured.")
    email = body.email.strip().lower()
    if not magic_mod.valid_email(email):
        raise HTTPException(status_code=422, detail="Enter a valid email address.")
    ip = request.client.host if request.client else "unknown"
    if magic_mod.rate_limited(email, ip):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Too many links requested. Try again later.")
    if not email.endswith(magic_mod.RESERVED_SUFFIX):
        with db.SessionLocal() as s:
            raw = magic_mod.create_token(s, email, safe_next(body.next))
            if body.marketing_consent:
                import welcome as welcome_mod
                if welcome_mod.configured():
                    welcome_mod.record_consent(s, email, body.locale, "signup-checkbox", ip)
            s.commit()
        try:
            magic_mod.send_link(email, f"{APP_ORIGIN}/api/auth/magic-link/callback?token={raw}", body.locale)
        except Exception:
            raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail="Could not send the email. Try again.")
    return {"status": "ok"}


@router.get("/magic-link/callback")
def magic_link_callback(token: str = ""):
    """Redeem the emailed token: single-use, then a normal session cookie.
    Redeeming proves inbox control, so the identity is email-verified and
    auto-merges with an OAuth account on the same verified email."""
    with db.SessionLocal() as s:
        redeemed = magic_mod.redeem_token(s, token)
        s.commit()
    if redeemed is None:
        return RedirectResponse(f"{FRONTEND_URL}/signin?error=magic_link", status_code=status.HTTP_302_FOUND)
    email, next_path = redeemed
    try:
        with db.SessionLocal() as s:
            user = upsert_identity(s, OAuthIdentity("email", email, email, True, ""))
            import welcome as welcome_mod
            from db_models import EmailConsent
            if welcome_mod.configured() and s.get(EmailConsent, email) and not s.get(EmailConsent, email).withdrawn_at:
                welcome_mod.record_consent(s, email, s.get(EmailConsent, email).locale, "signup-checkbox", "", user.id)
                welcome_mod.enroll(s, email, user.id)
            raw = create_session(s, user.id)
            s.commit()
    except AccountDeletedError:
        return RedirectResponse(f"{FRONTEND_URL}/signin?error=account_deleted", status_code=status.HTTP_302_FOUND)
    except SeatsFullError:
        return RedirectResponse(f"{FRONTEND_URL}/signin?error=seats_full", status_code=status.HTTP_302_FOUND)
    resp = RedirectResponse(f"{FRONTEND_URL}{safe_next(next_path) or '/'}", status_code=status.HTTP_302_FOUND)
    resp.set_cookie(COOKIE_NAME, raw, **cookie_kwargs())
    return resp


@router.get("/{provider}/login")
async def login(provider: str, request: Request, client: str | None = None, code_challenge: str | None = None,
                next: str | None = None):
    _check_provider(provider)
    request.session.pop("post_login_next", None)
    if safe_next(next):
        request.session["post_login_next"] = next
    # Native apps run OAuth in the system browser and get the result back via a deep link (see
    # auth/native.py). Remember the PKCE challenge across the provider round-trip; clear any stale one
    # so a later website login never redirects into the app.
    request.session.pop("native_challenge", None)
    if client == "native":
        if not native.valid_challenge(code_challenge):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid code_challenge.")
        request.session["native_challenge"] = code_challenge
    redirect_uri = f"{APP_ORIGIN}/api/auth/{provider}/callback"
    return await oauth_mod.client(provider).authorize_redirect(request, redirect_uri)


@router.api_route("/{provider}/callback", methods=["GET", "POST"])
async def callback(provider: str, request: Request):
    # POST as well as GET: Apple's authorize response is a form POST
    # (response_mode=form_post) — the only way the first-auth name arrives.
    if provider not in PROVIDERS:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown provider.")
    challenge = request.session.pop("native_challenge", None)
    try:
        info = await oauth_mod.fetch_identity(provider, request)
    except Exception:
        # Bad/expired state, denied consent, etc. Send the user back to sign-in, not a 500.
        if challenge:
            return RedirectResponse(f"{native.NATIVE_REDIRECT}?error=oauth", status_code=status.HTTP_302_FOUND)
        return RedirectResponse(f"{FRONTEND_URL}/signin?error=oauth", status_code=status.HTTP_302_FOUND)
    if challenge:
        # Native app: no cookie here (the system browser is not the app). Hand off a one-time code.
        try:
            with db.SessionLocal() as s:
                user = upsert_identity(s, info)
                code = native.create_code(s, user.id, challenge)
                s.commit()
        except AccountDeletedError:
            # A sign-in already in flight while the account was deleted:
            # no code, no session — the old account stays deleted.
            return RedirectResponse(f"{native.NATIVE_REDIRECT}?error=account_deleted", status_code=status.HTTP_302_FOUND)
        except SeatsFullError:
            # Seats full: no new account, no code — the app shows its own seats-full state.
            return RedirectResponse(f"{native.NATIVE_REDIRECT}?error=seats_full", status_code=status.HTTP_302_FOUND)
        return RedirectResponse(f"{native.NATIVE_REDIRECT}?code={code}", status_code=status.HTTP_302_FOUND)
    try:
        with db.SessionLocal() as s:
            user = upsert_identity(s, info)
            raw = create_session(s, user.id)
            s.commit()
    except AccountDeletedError:
        return RedirectResponse(f"{FRONTEND_URL}/signin?error=account_deleted", status_code=status.HTTP_302_FOUND)
    except SeatsFullError:
        # Seats full: no account was created (the refusal happens before the
        # insert), so send the visitor back to sign-in with the reason.
        return RedirectResponse(f"{FRONTEND_URL}/signin?error=seats_full", status_code=status.HTTP_302_FOUND)
    target = safe_next(request.session.pop("post_login_next", None)) or "/"
    resp = RedirectResponse(f"{FRONTEND_URL}{target}", status_code=status.HTTP_302_FOUND)
    resp.set_cookie(COOKIE_NAME, raw, **cookie_kwargs())
    return resp


class NativeExchange(BaseModel):
    code: str
    code_verifier: str


@router.post("/native/exchange")
def native_exchange(body: NativeExchange):
    """Swap a one-time code + PKCE verifier for a session token (native apps only)."""
    with db.SessionLocal() as s:
        user_id = native.redeem_code(s, body.code, body.code_verifier)
        if user_id is None:
            s.commit()  # keep the deletion: a code is never redeemable twice
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired code.")
        try:
            raw = create_session(s, user_id)
        except AccountDeletedError:
            # A code minted before the account was deleted: the code is
            # consumed (redeem already deleted it) and no session is ever
            # minted for the deleted account.
            s.commit()
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="This account was deleted.")
        s.commit()
    return {"token": raw}


@router.post("/logout")
def logout(request: Request):
    raw = request.cookies.get(COOKIE_NAME) or bearer_token(request)
    if raw:
        with db.SessionLocal() as s:
            delete_session(s, raw)
            s.commit()
    resp = JSONResponse({"status": "ok"})
    resp.delete_cookie(COOKIE_NAME, path="/")
    return resp


@router.get("/me")
def me(user_id: str = Depends(require_user_id)):
    with db.SessionLocal() as s:
        user = s.get(User, user_id)
        if user is None or user.deleted_at is not None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")
        return {
            "id": user.id,
            "display_name": user.display_name,
            "avatar_url": user.avatar_url,
            "providers": sorted({i.provider for i in user.identities}),
        }
