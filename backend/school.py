"""School classes: a join link that gives students paid access until an end date.

The admin creates a class (seats, end date) and sends its join link to the
teacher. A student signs in, agrees that their teacher can see their study
progress, and takes a seat. Access itself is decided in billing.is_subscribed,
from the class end date on every request, so nothing has to run when it ends.
"""
from __future__ import annotations

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import AwareDatetime, BaseModel, ConfigDict, Field
from sqlalchemy import func

import audit
import db
from admin import require_admin
from auth.deps import require_user_id, resolve_user_id
from db_models import SchoolClass, SchoolMember

router = APIRouter()


class NewClass(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    school_name: str = Field(min_length=1, max_length=120)
    class_name: str = Field(min_length=1, max_length=120)
    seats: int = Field(ge=1, le=1000)
    ends_at: AwareDatetime
    ai_enabled: bool = False


class ClassChanges(BaseModel):
    seats: int | None = Field(default=None, ge=1, le=1000)
    ends_at: AwareDatetime | None = None
    ai_enabled: bool | None = None


class JoinBody(BaseModel):
    consent: bool = False


def _utc(dt: datetime) -> datetime:
    """SQLite (dev) returns naive datetimes; they are always UTC."""
    return dt.astimezone(timezone.utc) if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def _seats_used(s, class_id: str) -> int:
    return s.query(func.count()).select_from(SchoolMember).filter(SchoolMember.class_id == class_id).scalar()


def _ended(c: SchoolClass) -> bool:
    return _utc(c.ends_at) <= datetime.now(timezone.utc)


def _admin_item(c: SchoolClass, used: int) -> dict:
    return {
        "id": c.id,
        "school_name": c.school_name,
        "class_name": c.class_name,
        "seats": c.seats,
        "seats_used": used,
        "ends_at": _utc(c.ends_at).isoformat(),
        "ended": _ended(c),
        "ai_enabled": c.ai_enabled,
        "join_code": c.join_code,
    }


# ---------- admin ----------


@router.get("/admin/classes", dependencies=[Depends(require_admin)])
def list_classes() -> dict:
    with db.SessionLocal() as s:
        used = dict(s.query(SchoolMember.class_id, func.count()).group_by(SchoolMember.class_id).all())
        classes = s.query(SchoolClass).order_by(SchoolClass.created_at.desc()).all()
        return {"items": [_admin_item(c, used.get(c.id, 0)) for c in classes]}


@router.post("/admin/classes", dependencies=[Depends(require_admin)], status_code=201)
def create_class(body: NewClass, request: Request) -> dict:
    ends_at = _utc(body.ends_at)
    if ends_at <= datetime.now(timezone.utc):
        raise HTTPException(status_code=400, detail="The end date must be in the future.")
    with db.SessionLocal() as s:
        c = SchoolClass(**{**body.model_dump(), "ends_at": ends_at})
        s.add(c)
        s.commit()
        item = _admin_item(c, 0)
    audit.record("class.create", details={"class_id": item["id"], "seats": item["seats"], "ends_at": item["ends_at"]}, request=request)
    return item


@router.patch("/admin/classes/{class_id}", dependencies=[Depends(require_admin)])
def update_class(class_id: str, body: ClassChanges, request: Request) -> dict:
    """Change seats, end date or AI. A past end date closes the class now."""
    changes = body.model_dump(exclude_none=True)
    if "ends_at" in changes:
        changes["ends_at"] = _utc(changes["ends_at"])
    with db.SessionLocal() as s:
        c = s.get(SchoolClass, class_id, with_for_update=True)
        if c is None:
            raise HTTPException(status_code=404, detail="Class not found.")
        used = _seats_used(s, class_id)
        if changes.get("seats", used) < used:
            raise HTTPException(status_code=400, detail=f"{used} students have already joined; seats can't go below that.")
        for key, value in changes.items():
            setattr(c, key, value)
        s.commit()
        item = _admin_item(c, used)
    audit.record("class.update", details={"class_id": class_id, **body.model_dump(mode="json", exclude_none=True)}, request=request)
    return item


# ---------- students ----------


def _class_for_code(s, code: str, lock: bool = False) -> SchoolClass:
    q = s.query(SchoolClass).filter(SchoolClass.join_code == code)
    c = (q.with_for_update() if lock else q).one_or_none()
    if c is None:
        raise HTTPException(status_code=404, detail="This class link is not valid.")
    return c


@router.get("/school/join/{code}")
def class_info(code: str, request: Request) -> dict:
    """What the join page shows, before or after sign-in."""
    user_id = resolve_user_id(request)
    with db.SessionLocal() as s:
        c = _class_for_code(s, code)
        return {
            "school_name": c.school_name,
            "class_name": c.class_name,
            "ends_at": _utc(c.ends_at).isoformat(),
            "ended": _ended(c),
            "full": _seats_used(s, c.id) >= c.seats,
            "joined": user_id is not None and s.get(SchoolMember, (c.id, user_id)) is not None,
        }


@router.post("/school/join/{code}")
def join_class(code: str, body: JoinBody, user_id: str = Depends(require_user_id)) -> dict:
    if not body.consent:
        raise HTTPException(status_code=400, detail="You need to agree before joining.")
    with db.SessionLocal() as s:
        # The lock makes students racing for the last seat wait for each other.
        c = _class_for_code(s, code, lock=True)
        if _ended(c):
            raise HTTPException(status_code=410, detail="This class has ended.")
        if s.get(SchoolMember, (c.id, user_id)) is None:
            if _seats_used(s, c.id) >= c.seats:
                raise HTTPException(status_code=409, detail="This class is full.")
            s.add(SchoolMember(class_id=c.id, user_id=user_id))
            s.commit()
    return {"joined": True}


@router.post("/school/leave/{code}")
def leave_class(code: str, user_id: str = Depends(require_user_id)) -> dict:
    """Withdraw: the seat is freed and the teacher no longer sees the student."""
    with db.SessionLocal() as s:
        c = _class_for_code(s, code)
        s.query(SchoolMember).filter_by(class_id=c.id, user_id=user_id).delete()
        s.commit()
    return {"joined": False}
