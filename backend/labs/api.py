"""FastAPI routes for interactive labs.

Thin HTTP layer only: it identifies the caller (via `resolve_visitor_id`), then delegates to the
SessionService (API -> Lab Service -> LabProvider). No orchestration logic lives here. The owner id
always comes from the session cookie or the guest cookie, never from the request body or path, so
one student cannot touch another's session. Responses use the *_public_dict() views, which omit
environment ids and provider internals.

Labs are **open to everyone for the free tier** (see FREE_LAB_IDS), signed in or not:
an anonymous visitor gets a server-signed guest id (see `auth.deps`) that scopes their
own sessions, and guest budgets (concurrent sessions, starts/hour) are enforced per
guest id and per hashed client address, so dropping the guest cookie resets nothing.
Every other lab requires an active subscription, enforced by `_check_lab_entitlement`
below — guests can never satisfy it, so there is no trial counter to game.
"""
from __future__ import annotations

import json
import logging
import time
from collections import defaultdict, deque
from datetime import datetime
from typing import Any

from fastapi import APIRouter, Body, Depends, HTTPException, Request, status
from sqlalchemy import select

import db
from auth.deps import guest_client_key, is_guest, require_user_id, resolve_user_id, resolve_visitor_id
from billing import is_subscribed
from db_models import LabCompletion
from labs import usage as lab_usage
from labs.i18n import LAB_LANGS, overlay_lab
from labs.registry import get_lab, list_labs
from labs.sessions import LabError, service
from labs.shells import meta as shell_meta

router = APIRouter(prefix="/labs", tags=["labs"])

log = logging.getLogger(__name__)


def _rate_limiter(max_calls: int, window: int):
    """Tiny in-memory per-owner rate limiter (one instance per endpoint)."""
    hits: dict[str, deque] = defaultdict(deque)

    def check(owner_id: str) -> None:
        now = time.monotonic()
        q = hits[owner_id]
        while q and q[0] <= now - window:
            q.popleft()
        if len(q) >= max_calls:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Lab rate limit reached. Slow down and try again shortly.",
            )
        q.append(now)

    check.clear = hits.clear  # tests reset between cases
    return check


_check_start_rate = _rate_limiter(30, 3600)   # lab starts per owner per hour
_check_exec_rate = _rate_limiter(600, 3600)   # shell commands per owner per hour
# Guest starts per CLIENT (hashed client address, auth.deps.guest_client_key)
# per hour: the same 30, counted across every guest identity from that
# address, so dropping/rotating the guest cookie cannot reset the budget.
# Signed-in starts are not counted here.
_check_guest_client_start_rate = _rate_limiter(30, 3600)

# Tests reset start-rate state through _check_start_rate.clear(); make that
# reset the per-client limiter too, so no suite leaks guest-client budget
# into the next case.
_reset_start_rates = _check_start_rate.clear


def _clear_start_rates() -> None:
    _reset_start_rates()
    _check_guest_client_start_rate.clear()


_check_start_rate.clear = _clear_start_rates

#: Findings payload cap: a client dict merged into session state must stay small so one
#: visitor can't grow per-session memory without bound.
MAX_FINDINGS_BYTES = 16 * 1024

_STATUS = {"not_found": 404, "invalid": 400, "unavailable": 503}


#: Labs anyone may start, signed in or not — the free-tier showcase.
#: Keyed by lab ID (the identifier the API routes on), not slug.
FREE_LAB_IDS = frozenset({"net-vlan-001", "py-basics-001"})


def _check_lab_entitlement(owner_id: str, lab_id: str) -> None:
    """Whether this caller may start (or keep using) this lab.

    Free-tier labs are open to everyone, guest or signed in. Every other lab
    requires an active subscription — `is_subscribed` also covers owners and
    trialing subscriptions, and never raises. Guests can never be subscribed
    (a `guest:` id matches no account), so they are limited to the free tier
    by construction; there is no trial counter to game.
    Raise HTTPException(402) to refuse; the client surfaces `detail`.
    """
    if lab_id in FREE_LAB_IDS:
        return
    if is_subscribed(owner_id):
        return
    raise HTTPException(
        status_code=status.HTTP_402_PAYMENT_REQUIRED,
        detail=f"This lab needs a subscription — upgrade to unlock all {len(list_labs())} labs.",
    )


def _check_session_entitlement(session_id: str, owner_id: str) -> None:
    """Re-check entitlement on an EXISTING session (billing F-05).

    Start-time gating is not enough: a subscription can lapse mid-session
    (cancelled, failed renewal, expired). Every read/mutating call on a
    non-free lab re-checks `is_subscribed` and refuses with 402, so a
    cancelled user keeps at most the session they already hold — they cannot
    run, validate, reset, or even read it further. Free labs are exempt.
    Raises LabError("not_found") when the session does not exist or is not
    the caller's (indistinguishable 404, via service.get). DELETE is
    deliberately NOT gated: exiting a lab must never be blocked.
    """
    session = service.get(session_id, owner_id)
    _check_lab_entitlement(owner_id, session.lab_id)


def _http(err: LabError) -> HTTPException:
    return HTTPException(status_code=_STATUS.get(err.code, 400), detail=err.message)


def _strip_locked_lab(view: dict[str, Any]) -> dict[str, Any]:
    """Catalogue-only view of a premium lab for a non-subscriber.

    Keeps what marketing/launcher rendering needs (id, slug, title,
    category, difficulty, estimated_minutes, workbench, environment
    timing, objective ids+labels, `free: False`) and drops everything
    that teaches or answers: the description (it enumerates the attack
    chain on several labs), objective descriptions/hints/validator
    names, targets, and the terminal banner (it names the target).
    The terminal prompt/multi_device flag stay: catalogue rendering and
    console-tab layout key off them and they teach nothing. Stripping happens
    AFTER the i18n overlay so a translated description cannot ride back
    in. Subscribers and free-tier labs always get the full view."""
    view = {**view, "description": "", "targets": [], "free": False}
    if view.get("terminal"):
        view["terminal"] = {**view["terminal"], "banner": []}
    view["objectives"] = [
        {"id": o.get("id"), "label": o.get("label")} for o in view.get("objectives") or []
    ]
    return view


@router.get("/definitions")
def get_definitions(request: Request, lang: str = "en") -> dict[str, Any]:
    # Catalogue view: no images or provider internals. Terminal labs also advertise their
    # shell's initial prompt + welcome banner so the client can seed the terminal.
    # ?lang=fr|es overlays translated catalogue text per lab, all-or-nothing
    # (labs/i18n.py): an untranslated or partial lab serves English whole.
    # The response names the requested language only when it is a known
    # content language, and each lab carries `translated` so the launcher
    # can badge untranslated labs instead of mixing silently.
    # Entitlement DOES shape the payload (paywall leak fix): starting a
    # premium lab was always gated, but its hints/descriptions/validator
    # names were served anonymously. Now a non-subscriber (anonymous,
    # guest, or signed-in free) gets the stripped catalogue view for
    # premium labs; free-tier labs and subscribers get the full view.
    # The session cookie rides along on the client's definitions fetch
    # (credentials: include), so subscribers are recognised here.
    served_request = lang if lang in LAB_LANGS else "en"
    user_id = resolve_user_id(request)
    entitled = bool(user_id) and is_subscribed(user_id)
    labs = []
    for lab in list_labs():
        view, served_lang = overlay_lab(lab.public_dict(), served_request)
        # True when this lab is actually served in the requested language
        # (always true for English, the source).
        view["translated"] = served_lang == served_request
        view["free"] = lab.id in FREE_LAB_IDS
        terminal = shell_meta(lab)
        if terminal:
            view["terminal"] = terminal
        if not entitled and not view["free"]:
            view = _strip_locked_lab(view)
        labs.append(view)
    return {"labs": labs, "lang": served_request}


def _record_completion(user_id: str | None, sess: dict[str, Any]) -> None:
    """Persist one lab completion for signed-in learners.

    Guests keep history in the browser only. Idempotent per session via the
    (user_id, session_id) unique constraint — repeat validations can't double
    count. A failed write must never fail the lab response, so errors are
    logged, not raised.
    """
    if not user_id or sess.get("status") != "COMPLETED":
        return
    try:
        started = datetime.fromisoformat(sess["started_at"])
        completed = datetime.fromisoformat(sess["completed_at"])
    except (KeyError, ValueError, TypeError):
        return
    duration = max(0, int((completed - started).total_seconds()))
    try:
        with db.SessionLocal() as s:
            exists = s.execute(
                select(LabCompletion.id).where(
                    LabCompletion.user_id == user_id,
                    LabCompletion.session_id == sess["id"],
                )
            ).first()
            if exists:
                return
            s.add(LabCompletion(
                user_id=user_id,
                lab_id=sess["lab_id"],
                session_id=sess["id"],
                duration_seconds=duration,
                completed_at=completed,
                # L-01 provenance: True when the completion rests on client
                # attestation ("I did this") rather than server-side evidence.
                attested=bool(sess.get("attested", False)),
            ))
            s.commit()
    except Exception:  # noqa: BLE001 — history is best-effort; the lab already worked
        log.exception("failed to record lab completion")


@router.get("/usage")
def get_lab_usage(user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    """Phase 0 lab-hours meter (shadow mode: hours used, never money owed).

    Signed-in only. Free-tier users get metered False. The summary is
    computed from the durable ledger plus live time accrued by open
    sessions; a DB failure must never block the page, so errors fail
    closed to an unmetered response.
    """
    try:
        return lab_usage.usage_summary(user_id)
    except Exception:  # noqa: BLE001 — the meter must never take the page down
        log.exception("lab usage summary failed for user %s", user_id)
        return {
            "metered": False,
            "used_seconds": 0,
            "allowance_seconds": lab_usage.ALLOWANCE_SECONDS,
            "overage_seconds": 0,
            "live_seconds": 0,
            "resets_at": None,
        }


@router.get("/history")
def lab_history(user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    """The signed-in learner's lab completions, newest first. The progress page
    aggregates these into per-lab completions and best/last times."""
    with db.SessionLocal() as s:
        rows = s.execute(
            select(
                LabCompletion.lab_id,
                LabCompletion.duration_seconds,
                LabCompletion.completed_at,
                LabCompletion.attested,
            )
            .where(LabCompletion.user_id == user_id)
            .order_by(LabCompletion.completed_at.desc())
            .limit(1000)
        ).all()
    return {
        "history": [
            {
                "lab_id": r.lab_id,
                "duration_seconds": r.duration_seconds,
                "completed_at": r.completed_at.isoformat(),
                # L-01 provenance: attested completions rest on the learner's
                # "I did this" claim, not on server-observed evidence.
                "attested": bool(r.attested),
            }
            for r in rows
        ]
    }


@router.post("/{lab_id}/start")
async def start_lab(
    lab_id: str, request: Request, owner_id: str = Depends(resolve_visitor_id)
) -> dict[str, Any]:
    # lab_id is looked up server-side; the client cannot pass an image, target or provider.
    if get_lab(lab_id) is None:
        raise HTTPException(status_code=404, detail="Lab not found.")
    _check_lab_entitlement(owner_id, lab_id)
    # Guests are budgeted per guest id AND per client address (hashed):
    # the cookie is droppable, the address is not, so rotating guest ids
    # resets neither the start rate nor the concurrent caps in
    # sessions.start. Signed-in owners pass no client key and keep only
    # their per-owner limits.
    client_key = guest_client_key(request) if is_guest(owner_id) else None
    if client_key is not None:
        _check_guest_client_start_rate(client_key)
    _check_start_rate(owner_id)
    try:
        session = await service.start(lab_id, owner_id, client_key=client_key)
    except LabError as err:
        raise _http(err)
    # Phase 0 lab-hours: write the ledger row at start (a no-op for guests,
    # mock labs, and the showcase lab) and return the meter summary so the
    # workspace can warn at 15h/18h/20h. A ledger failure must never fail
    # the start — the lab already worked.
    try:
        lab = get_lab(lab_id)
        if session.started_at is not None and lab is not None:
            lab_usage.record_start(
                owner_id,
                session.id,
                lab_id,
                lab.environment.provider,
                session.started_at,
                session.expires_at,
            )
    except Exception:  # noqa: BLE001 — metering is best-effort; the lab already worked
        log.exception("lab usage record failed for session %s", session.id)
    response = session.public_dict()
    try:
        response["usage"] = lab_usage.usage_summary(owner_id)
    except Exception:  # noqa: BLE001 — same best-effort rule as the ledger write
        log.exception("lab usage summary failed for user %s", owner_id)
    return response


@router.get("/sessions/{session_id}")
def get_session(session_id: str, lang: str = "en", owner_id: str = Depends(resolve_visitor_id)) -> dict[str, Any]:
    # ?lang=fr|es renders the stored (English) validator messages in that
    # language; unknown/absent lang serves English.
    try:
        session = service.get(session_id, owner_id)
        _check_lab_entitlement(owner_id, session.lab_id)
        return session.public_dict(lang if lang in LAB_LANGS else "en")
    except LabError as err:
        raise _http(err)


@router.post("/sessions/{session_id}/findings")
def record_findings(
    session_id: str,
    request: Request,
    body: dict = Body(default_factory=dict),
    owner_id: str = Depends(resolve_visitor_id),
) -> dict[str, Any]:
    findings = body.get("findings", body) if isinstance(body, dict) else {}
    if len(json.dumps(findings, default=str)) > MAX_FINDINGS_BYTES:
        raise HTTPException(status_code=413, detail="Findings payload too large.")
    # Trust boundary (L-01): sessions.record_findings only lets a client write
    # free-form `notes`; validator-read keys are server-derived (mock labs) or
    # explicit attestation, marked as such (Docker labs). See sessions.py.
    try:
        _check_session_entitlement(session_id, owner_id)
        return service.record_findings(session_id, owner_id, findings).public_dict()
    except LabError as err:
        raise _http(err)


@router.post("/sessions/{session_id}/exec")
async def exec_in_session(
    session_id: str,
    lang: str = "en",
    body: dict = Body(default_factory=dict),
    owner_id: str = Depends(resolve_visitor_id),
    user_id: str | None = Depends(resolve_user_id),
) -> dict[str, Any]:
    _check_exec_rate(owner_id)
    # The command is untrusted input; the (mock) provider only pattern-matches it, never runs it.
    command = body.get("command", "") if isinstance(body, dict) else ""
    if not isinstance(command, str):
        raise HTTPException(status_code=400, detail="command must be a string.")
    try:
        _check_session_entitlement(session_id, owner_id)
        session, result = await service.exec_command(
            session_id, owner_id, command, lang if lang in LAB_LANGS else "en")
    except LabError as err:
        raise _http(err)
    sess = session.public_dict(lang if lang in LAB_LANGS else "en")
    _record_completion(user_id, sess)
    return {
        "output": result.output,
        "exit_code": result.exit_code,
        "clear": result.clear,
        "prompt": result.prompt,
        "session": sess,
    }


@router.post("/sessions/{session_id}/validate")
async def validate_session(
    session_id: str,
    lang: str = "en",
    owner_id: str = Depends(resolve_visitor_id),
    user_id: str | None = Depends(resolve_user_id),
) -> dict[str, Any]:
    try:
        _check_session_entitlement(session_id, owner_id)
        served = lang if lang in LAB_LANGS else "en"
        sess = (await service.validate(session_id, owner_id, served)).public_dict(served)
    except LabError as err:
        raise _http(err)
    _record_completion(user_id, sess)
    return sess


@router.post("/sessions/{session_id}/reset")
async def reset_session(session_id: str, owner_id: str = Depends(resolve_visitor_id)) -> dict[str, Any]:
    try:
        _check_session_entitlement(session_id, owner_id)
        return (await service.reset(session_id, owner_id)).public_dict()
    except LabError as err:
        raise _http(err)


@router.delete("/sessions/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_session(session_id: str, owner_id: str = Depends(resolve_visitor_id)) -> None:
    await service.destroy(session_id, owner_id)  # idempotent: always 204
