"""Server-side progress: one JSON document per user.

Matches the shape the Academy already stores in localStorage (itfund-academy-v1), so the client and
server share one format and a `serverAdapter` can write through (C3.4). The user always comes from
the session, never the body. Writes are guarded by an optimistic version (If-Match) so two devices
can't silently overwrite each other, and are bounded in size and rate.
"""
from __future__ import annotations

import json
import logging
import time
from collections import defaultdict, deque

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status

from sqlalchemy.exc import IntegrityError

import db
from auth.deps import require_user_id
from db_models import Progress
from progress_ids import build_id_map, dual_key_state, translate_state

log = logging.getLogger("progress")

router = APIRouter(prefix="/academy", tags=["progress"])

MAX_BYTES = 256 * 1024          # a full Academy state is a few KB; 256KB is generous headroom
RATE_MAX = 30                   # writes
RATE_WINDOW = 60                # seconds, per user

_writes: dict[str, deque] = defaultdict(deque)

# Frozen-map pairs (legacyId -> {id, deckId}) built once from content.json.
# If content.json cannot be read, normalisation degrades to a no-op (the
# server stores state opaquely, exactly as before PR 3) rather than taking
# progress down with content: progress must never 500 for a content problem.
_ID_MAP: dict | None = None


def _get_id_map() -> dict:
    global _ID_MAP
    if _ID_MAP is None:
        try:
            import content as content_module

            _ID_MAP = build_id_map(content_module.load_data())
        except Exception:
            log.warning("progress normalisation disabled: content.json could not be read", exc_info=True)
            _ID_MAP = {}
    return _ID_MAP


def _rate_limit(user_id: str) -> None:
    now = time.monotonic()
    q = _writes[user_id]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_MAX:
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail="Too many writes; slow down.")
    q.append(now)


def _read(user_id: str) -> tuple[dict, int]:
    with db.SessionLocal() as s:
        row = s.get(Progress, user_id)
        return (row.state, row.version) if row else ({}, 0)


def _check_account(request: Request, user_id: str) -> None:
    # An older tab can keep its own progress cache after another tab changes
    # the browser's session cookie. Never sync that cache under the new session.
    expected = request.headers.get("x-progress-account")
    if expected is not None and expected != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Progress account changed.")


@router.get("/progress")
def get_progress(request: Request, user_id: str = Depends(require_user_id)) -> dict:
    _check_account(request, user_id)
    state, version = _read(user_id)
    # PR 3 (compatibility contract §2-§3): a marked (new) client gets the
    # stored state as-is (UUID); an unmarked (old) client gets the dual-keyed
    # shape, so its positional lookups hit immediately. The stored row is
    # never dual-keyed.
    if request.headers.get("x-card-id-version") == "2":
        return {"state": state, "version": version}
    return {"state": dual_key_state(state, _get_id_map()), "version": version}


@router.put("/progress")
async def put_progress(request: Request, response: Response, user_id: str = Depends(require_user_id)) -> dict:
    _check_account(request, user_id)
    if_match = request.headers.get("if-match")
    if if_match is None:
        raise HTTPException(status_code=status.HTTP_428_PRECONDITION_REQUIRED, detail="If-Match (version) header required.")
    try:
        expected = int(if_match.strip().strip('"'))
    except ValueError:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="If-Match must be an integer version.")

    raw = await request.body()
    if len(raw) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="Progress payload too large.")  # 413 Content Too Large
    try:
        body = json.loads(raw or b"{}")
    except (ValueError, RecursionError):
        # A deeply nested body raises RecursionError, not ValueError: it is
        # still a malformed payload, not a 500.
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Body must be JSON.")
    state = body.get("state") if isinstance(body, dict) else None
    if not isinstance(state, dict):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="`state` must be an object.")

    # PR 3 (compatibility contract §2, §4): translate any legacy card keys
    # through the frozen map before storing (both clients), applying the
    # §4.2 collision rules — the stored row is always UUID-only. If-Match /
    # 409 / 428 / 413 / rate-limit behaviour is untouched.
    state = translate_state(state, _get_id_map())["state"]

    _rate_limit(user_id)

    with db.SessionLocal() as s:
        # Lock the row between the version check and the write so two devices racing with the
        # same expected version can't both pass (lost update). No-op on SQLite, real on Postgres.
        row = s.get(Progress, user_id, with_for_update=True)
        current = row.version if row else 0
        if expected != current:
            # Another device wrote first: hand back the current server copy so the client can merge.
            response.status_code = status.HTTP_409_CONFLICT
            return {"state": row.state if row else {}, "version": current}
        inserting = row is None
        if inserting:
            row = Progress(user_id=user_id, state=state, version=1)
            s.add(row)
        else:
            row.state = state
            row.version = current + 1
        new_version = row.version
        try:
            s.commit()
        except IntegrityError:
            s.rollback()
            # A first write cannot lock a row that does not exist yet. If
            # another transaction inserted it, return its committed version.
            if not inserting:
                raise
            winner = s.get(Progress, user_id)
            if winner is None:
                raise
            response.status_code = status.HTTP_409_CONFLICT
            return {"state": winner.state, "version": winner.version}
    return {"version": new_version}
