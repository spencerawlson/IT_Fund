"""FastAPI routes for Cyber Missions (lab missions + decision boards).

Thin HTTP layer only: it identifies the caller, enforces the subscription
entitlement, then delegates the lab half to the labs SessionService and keeps
the mission half (attempt row, mission findings, choices) in Postgres via
db_models.MissionAttempt.

Every endpoint requires a signed-in subscriber (401 anonymous, 402
non-subscriber; entitlement re-checked per call). The owner id always comes
from the session cookie, never from the request body or path, so one learner
cannot touch another's attempt — another user's attempt reads as 404.

Mounted on both /missions/* and /api/missions/* (see main.py), like the labs
router. The lab session itself is driven through the existing /labs API
(exec/validate), which is what records the LabCompletion row the lab's own
once-per-lab XP reads. Mission XP is separate: it is keyed to the mission,
not the lab (see _first_time_xp).
"""
from __future__ import annotations

import time
from collections import defaultdict, deque
from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter, Body, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from sqlalchemy import select

import db
from auth.deps import require_user_id
from billing import is_subscribed
from db_models import MissionAttempt
from labs.missions import TOPOLOGY_DEVICES, copy_findings, get_mission, initial_findings, list_missions
from labs.sessions import COMPLETED, RUNNING, LabError, service
from labs.validators import VALIDATORS
from labs.validators_i18n import translate_validator_message

router = APIRouter(prefix="/missions", tags=["missions"])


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
                detail="Mission rate limit reached. Slow down and try again shortly.",
            )
        q.append(now)

    check.clear = hits.clear  # tests reset between cases
    return check


_check_start_rate = _rate_limiter(30, 3600)    # mission starts per owner per hour (same as lab starts)
_check_action_rate = _rate_limiter(300, 3600)  # mission actions per owner per hour

_STATUS = {"not_found": 404, "invalid": 400, "unavailable": 503}

#: Max length of one incident-report field (document / save_draft actions).
MAX_REPORT_FIELD_CHARS = 2000

#: Max length of one flood-report field (report_flooder action): an IP
#: address and a flood type are both short; anything longer is not an answer.
MAX_FLOOD_FIELD_CHARS = 64


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _check_mission_entitlement(user_id: str) -> None:
    """Missions are premium-only (lab missions wrap a premium lab;
    decision-board missions are premium content too), so there is no
    free-tier mission. Guests can never be subscribed."""
    if is_subscribed(user_id):
        return
    raise HTTPException(
        status_code=status.HTTP_402_PAYMENT_REQUIRED,
        detail="This mission needs a subscription — upgrade to unlock Cyber Missions.",
    )


def _http(err: LabError) -> HTTPException:
    return HTTPException(status_code=_STATUS.get(err.code, 400), detail=err.message)


# ---- objective evaluation ----

def _lab_objective_results(definition, lab_session, lang: str = "en") -> list[dict[str, Any]]:
    """Per-objective results for the wrapped lab, from the session's latest
    validation (no re-validation here — the caller decides when to refresh)."""
    results: list[dict[str, Any]] = []
    if definition.lab_id is None:
        return results  # decision-board mission: no lab objectives
    if lab_session is None:
        for obj in definition.lab_objectives():
            results.append({"id": obj.id, "label": definition.localized_objective_label(obj.id, lang, obj.label), "passed": False,
                            "message": translate_validator_message("The lab session is no longer available.", lang)})
        return results
    by_id = {r.get("objective_id"): r for r in (lab_session.validation_results or [])}
    for obj in definition.lab_objectives():
        stored = by_id.get(obj.id)
        if stored is not None:
            results.append({"id": obj.id, "label": definition.localized_objective_label(obj.id, lang, obj.label),
                            "passed": bool(stored.get("passed")),
                            "message": translate_validator_message(stored.get("message", ""), lang)})
        else:
            results.append({"id": obj.id, "label": definition.localized_objective_label(obj.id, lang, obj.label),
                            "passed": bool((lab_session.progress or {}).get(obj.id, False)),
                            "message": ""})
    return results


def _mission_objective_results(definition, findings: dict[str, Any], lang: str = "en") -> list[dict[str, Any]]:
    """Per-objective results for the mission-only objectives, by running their
    validators against the attempt's mission findings."""
    results: list[dict[str, Any]] = []
    for obj in definition.objectives:
        fn = VALIDATORS[obj.validator]
        try:
            passed, message, _evidence = fn(obj.args, findings)
        except Exception:  # noqa: BLE001 — a validator bug must fail the objective, not the request
            passed, message = False, "Could not evaluate this objective."
        message = translate_validator_message(message, lang)
        results.append({"id": obj.id, "label": definition.localized_objective_label(obj.id, lang, obj.label), "passed": bool(passed), "message": message})
    return results


def _objective_results(definition, lab_session, findings: dict[str, Any], lang: str = "en") -> list[dict[str, Any]]:
    """Lab objectives first, then the mission-only objectives, in order."""
    return _lab_objective_results(definition, lab_session, lang) + _mission_objective_results(definition, findings, lang)


def _get_lab_session(attempt: MissionAttempt, user_id: str):
    """The wrapped lab session, or None when it is gone (expired/destroyed).
    Never raises for a missing session — the attempt outlives it. Always
    None for lab-optional decision-board attempts (lab_session_id NULL)."""
    if not attempt.lab_session_id:
        return None
    try:
        return service.get(attempt.lab_session_id, user_id)
    except LabError:
        return None


def _attempt_dict(attempt: MissionAttempt, passed_ids: list[str]) -> dict[str, Any]:
    return {
        "id": attempt.id,
        "mission_id": attempt.mission_id,
        "status": attempt.status,
        "score": attempt.score,
        "xp_awarded": attempt.xp_awarded,
        "objectives_passed": list(passed_ids),
        "findings": copy_findings(attempt.findings),
        "choices": list(attempt.choices or []),
        "lab_session_id": attempt.lab_session_id,
        "started_at": attempt.started_at.isoformat() if attempt.started_at else None,
        "completed_at": attempt.completed_at.isoformat() if attempt.completed_at else None,
    }


def _attempt_view(attempt: MissionAttempt, user_id: str, lang: str = "en") -> dict[str, Any]:
    """{attempt, session, objectives} — the shared read shape for GET attempt
    and POST action. objectives_passed on the attempt reflects this evaluation."""
    definition = get_mission(attempt.mission_id)
    lab_session = _get_lab_session(attempt, user_id)
    findings = copy_findings(attempt.findings)
    objectives = _objective_results(definition, lab_session, findings, lang)
    passed_ids = [o["id"] for o in objectives if o["passed"]]
    return {
        "attempt": _attempt_dict(attempt, passed_ids),
        "session": lab_session.public_dict(lang) if lab_session is not None else None,
        "objectives": objectives,
    }


def _load_attempt(s, attempt_id: str, user_id: str) -> MissionAttempt:
    """An attempt owned by this user; another user's (or a missing) attempt
    reads as the same 404, so ownership can't be probed."""
    row = s.get(MissionAttempt, attempt_id)
    if row is None or row.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mission attempt not found.")
    return row


def _first_time_xp(s, attempt: MissionAttempt) -> int:
    """The mission definition's XP the first time this learner completes
    THIS mission, else 0 — no double XP.

    Keyed to the mission, not the lab. The old rule also required no prior
    LabCompletion row for the wrapped lab, which meant a learner who had
    already validated the lab's objectives — e.g. in an earlier attempt that
    could not complete — earned 0 XP on their first completable mission
    attempt. The lab keeps its own once-per-lab XP (50 + 30, paid when the
    lab session completes); the mission pays its own XP once per mission,
    even if the lab was completed standalone first. A prior completed
    attempt of the same mission still disqualifies (replays pay 0)."""
    definition = get_mission(attempt.mission_id)
    prior_mission = s.execute(
        select(MissionAttempt.id).where(
            MissionAttempt.user_id == attempt.user_id,
            MissionAttempt.mission_id == attempt.mission_id,
            MissionAttempt.status == "completed",
            MissionAttempt.id != attempt.id,
        )
    ).first()
    if prior_mission is not None:
        return 0
    return definition.xp


# ---- catalogue ----

@router.get("/definitions")
def get_definitions(lang: str = "en", user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    _check_mission_entitlement(user_id)
    return {"missions": [m.public_list_dict(lang) for m in list_missions()]}


@router.get("/history")
def mission_history(user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    """The signed-in learner's mission attempts, newest first."""
    _check_mission_entitlement(user_id)
    with db.SessionLocal() as s:
        rows = s.execute(
            select(MissionAttempt)
            .where(MissionAttempt.user_id == user_id)
            .order_by(MissionAttempt.started_at.desc())
        ).scalars().all()
    return {
        "history": [
            {
                "id": r.id,
                "mission_id": r.mission_id,
                "status": r.status,
                "score": r.score,
                "xp_awarded": r.xp_awarded,
                "started_at": r.started_at.isoformat() if r.started_at else None,
                "completed_at": r.completed_at.isoformat() if r.completed_at else None,
            }
            for r in rows
        ]
    }


@router.get("/attempts/{attempt_id}")
def get_attempt(attempt_id: str, lang: str = "en", user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    _check_mission_entitlement(user_id)
    with db.SessionLocal() as s:
        attempt = _load_attempt(s, attempt_id, user_id)
        return _attempt_view(attempt, user_id, lang)


@router.get("/{mission_id}")
def get_mission_definition(mission_id: str, lang: str = "en", user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    _check_mission_entitlement(user_id)
    definition = get_mission(mission_id)
    if definition is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mission not found.")
    return definition.public_dict(lang)


# ---- lifecycle ----

@router.post("/{mission_id}/start")
async def start_mission(mission_id: str, lang: str = "en", user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    definition = get_mission(mission_id)
    if definition is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Mission not found.")
    _check_mission_entitlement(user_id)
    # Resume: a reload/remount must return the learner's in-progress attempt,
    # not start a fresh one at 0/9. Only a live lab session is resumable —
    # RUNNING, or COMPLETED when the lab work is done but the report is not.
    # An attempt whose session is gone (expired/destroyed) is abandoned and a
    # fresh one starts instead. At most one attempt per (user, mission) stays
    # in_progress, so a reload never strands the learner on a dead attempt.
    # A resume is not a start, so it does not consume the start rate budget.
    with db.SessionLocal() as s:
        priors = s.execute(
            select(MissionAttempt)
            .where(MissionAttempt.user_id == user_id,
                   MissionAttempt.mission_id == definition.id,
                   MissionAttempt.status == "in_progress")
            .order_by(MissionAttempt.started_at.desc())
        ).scalars().all()
    if priors:
        latest = priors[0]
        lab_session = _get_lab_session(latest, user_id)
        # Decision-board attempts have no lab session to lose: any
        # in-progress attempt is resumable as-is.
        resumable = definition.lab_id is None or (
            lab_session is not None and lab_session.status in (RUNNING, COMPLETED)
        )
        if resumable:
            with db.SessionLocal() as s:
                attempt = _load_attempt(s, latest.id, user_id)
                view = _attempt_view(attempt, user_id, lang)
            return {"attempt": view["attempt"],
                    "session": lab_session.public_dict(lang) if lab_session is not None else None,
                    "objectives": view["objectives"], "mission": definition.public_dict(lang),
                    "resumed": True}
        with db.SessionLocal() as s:
            for prior in priors:
                row = s.get(MissionAttempt, prior.id)
                if row is not None and row.status == "in_progress":
                    row.status = "abandoned"
            s.commit()
    _check_start_rate(user_id)
    lab_session = None
    if definition.lab_id is not None:
        try:
            lab_session = await service.start(definition.lab_id, user_id)
        except LabError as err:
            raise _http(err)
    with db.SessionLocal() as s:
        attempt = MissionAttempt(
            user_id=user_id,
            mission_id=definition.id,
            definition_version=definition.version,
            lab_session_id=lab_session.id if lab_session is not None else None,
            status="in_progress",
            score=None,
            objectives_passed=[],
            choices=[],
            findings=initial_findings(),
            xp_awarded=0,
            started_at=_now(),
            completed_at=None,
        )
        s.add(attempt)
        s.commit()
        attempt_id = attempt.id
    with db.SessionLocal() as s:
        attempt = _load_attempt(s, attempt_id, user_id)
        view = _attempt_view(attempt, user_id, lang)
    return {"attempt": view["attempt"],
            "session": lab_session.public_dict(lang) if lab_session is not None else None,
            "objectives": view["objectives"], "mission": definition.public_dict(lang)}


@router.post("/attempts/{attempt_id}/action")
async def mission_action(
    attempt_id: str,
    lang: str = "en",
    body: dict = Body(default_factory=dict),
    user_id: str = Depends(require_user_id),
) -> dict[str, Any]:
    _check_mission_entitlement(user_id)
    if not isinstance(body, dict):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Body must be an object.")
    action_type = body.get("type")
    with db.SessionLocal() as s:
        attempt = _load_attempt(s, attempt_id, user_id)
        if attempt.status != "in_progress":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Cannot act on a mission attempt that is {attempt.status}.",
            )
        _check_action_rate(user_id)
        definition = get_mission(attempt.mission_id)
        findings = copy_findings(attempt.findings)
        choices = list(attempt.choices or [])

        if action_type in ("inspect_evidence", "make_decision"):
            # Decision-board actions (CISSP Phase 2). Findings gating:
            # decisions stay locked until EVERY evidence card is inspected,
            # enforced here server-side — the board UI disabling the
            # buttons is only a hint. A wrong decision is stored, not an
            # error: the decision_board_correct validator reports how many
            # are right, never which one is wrong.
            if definition.shape != "decision-board" or not definition.board:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="This mission has no decision board.",
                )
            evidence_ids = [e["id"] for e in definition.board["evidence"]]
            if action_type == "inspect_evidence":
                evidence_id = body.get("evidence_id")
                if evidence_id not in evidence_ids:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"evidence_id must be one of {', '.join(evidence_ids)}.",
                    )
                if evidence_id not in findings["evidence_inspected"]:
                    findings["evidence_inspected"].append(evidence_id)
                choices.append({"type": "inspect_evidence", "evidence_id": evidence_id})
            else:
                missing_evidence = [e for e in evidence_ids
                                    if e not in findings["evidence_inspected"]]
                if missing_evidence:
                    return JSONResponse(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        content={"missing_evidence": missing_evidence},
                    )
                decision_id = body.get("decision_id")
                option_id = body.get("option_id")
                decision = next((d for d in definition.board["decisions"]
                                 if d["id"] == decision_id), None)
                if decision is None or option_id not in [o["id"] for o in decision["options"]]:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail="decision_id and option_id must name a decision and one of its options.",
                    )
                findings["decisions"][decision_id] = option_id
                choices.append({"type": "make_decision", "decision_id": decision_id,
                                "option_id": option_id})
        elif action_type == "inspect_device":
            if definition.shape != "lab-soc":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="This mission has no topology to inspect.",
                )
            device = body.get("device")
            if device not in TOPOLOGY_DEVICES:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"device must be one of {', '.join(TOPOLOGY_DEVICES)}.",
                )
            inspected = findings["topology"]["inspected"]
            if device not in inspected:
                inspected.append(device)
            choices.append({"type": "inspect_device", "device": device})
        elif action_type == "inspect_firewall":
            if definition.shape != "lab-soc":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="This mission has no firewall to inspect.",
                )
            findings["firewall"]["inspected"] = True
            choices.append({"type": "inspect_firewall"})
        elif action_type == "report_flooder":
            # Operation Packet Flood: the learner reports which host is
            # flooding and what kind of flood it is. The finding is stored,
            # never graded here — the flood_source_identified validator
            # checks it against the ground truth in flood.pcap, so a wrong
            # report is a 200 with the objective still open (and the
            # validator's message saying which half is wrong), not an
            # error. Only missions with that objective accept the action.
            if not any(o.validator == "flood_source_identified" for o in definition.objectives):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="This mission has no flood to report.",
                )
            flood = findings["flood"]
            for key in ("source_ip", "flood_type"):
                value = body.get(key)
                if not isinstance(value, str) or len(value) > MAX_FLOOD_FIELD_CHARS:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"{key} must be a string of at most {MAX_FLOOD_FIELD_CHARS} characters.",
                    )
                flood[key] = value.strip()
            choices.append({"type": "report_flooder"})
        elif action_type == "document":
            report = findings["incident_report"]
            for key in ("summary", "root_cause", "fix"):
                value = body.get(key)
                if not isinstance(value, str) or len(value) > MAX_REPORT_FIELD_CHARS:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"{key} must be a string of at most {MAX_REPORT_FIELD_CHARS} characters.",
                    )
                report[key] = value.strip()
            choices.append({"type": "document"})
        elif action_type == "save_draft":
            # Autosave for the report form: stores the in-progress text in
            # incident_report_draft so a reload restores it. Deliberately NOT
            # incident_report — the document validator reads that key only,
            # so a draft (even a full-length one) can never pass the document
            # objective on its own; only the document action on filing does.
            # No choice is appended: a draft save is not a mission action.
            # Partial drafts are fine: keys may be empty or absent.
            draft = findings["incident_report_draft"]
            for key in ("summary", "root_cause", "fix"):
                if key not in body:
                    continue
                value = body.get(key)
                if not isinstance(value, str) or len(value) > MAX_REPORT_FIELD_CHARS:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"{key} must be a string of at most {MAX_REPORT_FIELD_CHARS} characters.",
                    )
                draft[key] = value.strip()
        elif action_type == "submit_report":
            lab_session = _get_lab_session(attempt, user_id)
            objectives = _objective_results(definition, lab_session, findings)
            missing = [o["id"] for o in objectives
                       if not o["passed"] and o["id"] != "report"]
            if missing:
                return JSONResponse(status_code=status.HTTP_400_BAD_REQUEST,
                                    content={"missing": missing})
            findings["incident_report"]["submitted"] = True
            # The draft has served its purpose: the filed text lives in
            # incident_report now, so a later resume must not resurrect it.
            findings["incident_report_draft"] = {"summary": "", "root_cause": "", "fix": ""}
            choices.append({"type": "submit_report"})
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unknown action type: {action_type!r}.",
            )

        attempt.findings = findings
        attempt.choices = choices
        # Refresh the stored passed list so the row reflects this action.
        objectives = _objective_results(definition, _get_lab_session(attempt, user_id), findings)
        attempt.objectives_passed = [o["id"] for o in objectives if o["passed"]]
        s.commit()
        return _attempt_view(attempt, user_id, lang)


@router.post("/attempts/{attempt_id}/complete")
async def complete_mission(attempt_id: str, lang: str = "en", user_id: str = Depends(require_user_id)) -> dict[str, Any]:
    _check_mission_entitlement(user_id)
    with db.SessionLocal() as s:
        attempt = _load_attempt(s, attempt_id, user_id)
        definition = get_mission(attempt.mission_id)
        if attempt.status == "completed":
            # Idempotent re-complete: the stored result, same XP, no re-award.
            view = _attempt_view(attempt, user_id, lang)
            return {
                "attempt": view["attempt"],
                "score": attempt.score,
                "xp_awarded": attempt.xp_awarded,
                "objectives": view["objectives"],
                "debrief": definition.localized_debrief_win(lang),
            }
        if attempt.status != "in_progress":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Cannot complete a mission attempt that is {attempt.status}.",
            )
        lab_session = _get_lab_session(attempt, user_id)
        if definition.lab_id is not None:
            if lab_session is None:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="The lab session is no longer available; start a new attempt.",
                )
            try:
                lab_session = await service.validate(lab_session.id, user_id, lang)
            except LabError as err:
                raise _http(err)
        # Decision-board missions complete on findings alone; score and XP
        # use the same rules as lab missions (definition scoring totals
        # 100; 80 XP first completion only, replay 0 — _first_time_xp).
        findings = copy_findings(attempt.findings)
        objectives = _objective_results(definition, lab_session, findings, lang)
        missing = [o["id"] for o in objectives if not o["passed"]]
        if missing:
            return JSONResponse(status_code=status.HTTP_400_BAD_REQUEST,
                                content={"missing": missing})
        passed_count = len(objectives)
        score = definition.scoring["per_objective"] * passed_count + definition.scoring["completion_bonus"]
        xp = _first_time_xp(s, attempt)
        attempt.status = "completed"
        attempt.completed_at = _now()
        attempt.score = score
        attempt.xp_awarded = xp
        attempt.objectives_passed = [o["id"] for o in objectives]
        s.commit()
        view = _attempt_view(attempt, user_id, lang)
        return {
            "attempt": view["attempt"],
            "score": score,
            "xp_awarded": xp,
            "objectives": objectives,
            "debrief": definition.localized_debrief_win(lang),
        }
