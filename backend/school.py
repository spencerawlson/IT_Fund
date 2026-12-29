"""School classes: a join link that gives students paid access until an end date.

The admin creates a class (seats, end date) and sends its join link to the
teacher. A student signs in, agrees that their teacher can see their study
progress, and takes a seat. The teacher (matched by verified email) sees the
class at /teach until it ends. Access itself is decided in billing.is_subscribed,
from the class end date on every request, so nothing has to run when it ends.
Memberships and the teacher's email are erased KEEP_AFTER_END later (main.py's
periodic loop).
"""
from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import AfterValidator, AwareDatetime, BaseModel, ConfigDict, Field
from sqlalchemy import func

import audit
import db
from admin import _account_item, _account_maps, _lessons_passed, _valid_email, require_admin, score_pct
from admin_auth import verified_emails
from auth.deps import require_user_id, resolve_user_id
from db_models import LabCompletion, SchoolClass, SchoolMember, User

router = APIRouter()

#: How long an ended class keeps its students and teacher email. The privacy
#: page (privacy.keepBody) states this; change both together.
KEEP_AFTER_END = timedelta(days=90)

#: Progress keys holding practice-exam attempts (src/lib/academy.js) -> exam name.
EXAMS = {
    "exams": "CISSP",
    "secplusExams": "Security+",
    "cysaExams": "CySA+",
    "aws-saaExams": "AWS Solutions Architect",
    "aws-securityExams": "AWS Security",
}


def _clean_email(value: str) -> str:
    """Lower-cased; an empty string means "no teacher"."""
    value = value.strip().lower()
    if value and not _valid_email(value):
        raise ValueError("Enter a valid teacher email.")
    return value


TeacherEmail = Annotated[str, Field(max_length=320), AfterValidator(_clean_email)]


class NewClass(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    school_name: str = Field(min_length=1, max_length=120)
    class_name: str = Field(min_length=1, max_length=120)
    seats: int = Field(ge=1, le=1000)
    ends_at: AwareDatetime
    ai_enabled: bool = False
    voice_enabled: bool = False
    teacher_email: TeacherEmail = ""


class ClassChanges(BaseModel):
    seats: int | None = Field(default=None, ge=1, le=1000)
    ends_at: AwareDatetime | None = None
    ai_enabled: bool | None = None
    voice_enabled: bool | None = None
    teacher_email: TeacherEmail | None = None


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
        "voice_enabled": c.voice_enabled,
        "teacher_email": c.teacher_email or "",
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
    """Change seats, end date, teacher, AI tutor or voices. A past end date closes the class now."""
    changes = body.model_dump(exclude_none=True)
    now = datetime.now(timezone.utc)
    with db.SessionLocal() as s:
        c = s.get(SchoolClass, class_id, with_for_update=True)
        if c is None:
            raise HTTPException(status_code=404, detail="Class not found.")
        if "ends_at" in changes:
            new_end = _utc(changes.pop("ends_at"))
            if not _ended(c):
                # Never earlier than now: KEEP_AFTER_END counts from the real end.
                changes["ends_at"] = max(new_end, now)
            elif new_end > now:
                # Students agreed to share only until the class ended.
                raise HTTPException(status_code=400, detail="This class has ended and can't be reopened. Create a new class so students can agree again.")
        used = _seats_used(s, class_id)
        if changes.get("seats", used) < used:
            raise HTTPException(status_code=400, detail=f"{used} students have already joined; seats can't go below that.")
        for key, value in changes.items():
            setattr(c, key, value)
        s.commit()
        item = _admin_item(c, used)
    details = body.model_dump(mode="json", exclude_none=True)
    if "teacher_email" in details:
        details["teacher_email"] = "set" if details["teacher_email"] else "cleared"  # the log outlives the email
    audit.record("class.update", details={"class_id": class_id, **details}, request=request)
    return item


def erase_ended_classes() -> int:
    """Erase the memberships and teacher emails of classes that ended more than
    KEEP_AFTER_END ago. The class itself stays, for sales records."""
    old = SchoolClass.ends_at < datetime.now(timezone.utc) - KEEP_AFTER_END
    with db.SessionLocal() as s:
        erased = s.query(SchoolMember).filter(
            SchoolMember.class_id.in_(s.query(SchoolClass.id).filter(old))).delete(synchronize_session=False)
        erased += s.query(SchoolClass).filter(old, SchoolClass.teacher_email != "").update(
            {"teacher_email": None}, synchronize_session=False)
        s.commit()
    return erased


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


# ---------- teacher ----------


def _exam_scores(state: dict) -> list[dict]:
    """Best score and number of attempts per practice exam the student took."""
    scores = []
    for key, name in EXAMS.items():
        attempts = state[key]
        if attempts:
            scores.append({"exam": name, "best": max(score_pct(a.get("pct")) for a in attempts), "attempts": len(attempts)})
    return scores


def _since(state: dict | None, joined_at: datetime) -> dict:
    """The lessons and practice exams dated after the student joined."""
    start = _utc(joined_at).timestamp() * 1000  # the browser saves dates in milliseconds

    def recent(item) -> bool:
        at = item.get("at") if isinstance(item, dict) else None
        return isinstance(at, (int, float)) and at >= start

    state = state if isinstance(state, dict) else {}
    # shortcut: a lesson redone after joining keeps its earlier best score (the
    # join page says so); save a score per attempt if that ever matters.
    lessons = state.get("lessons")
    kept = {"lessons": {k: v for k, v in lessons.items() if recent(v)} if isinstance(lessons, dict) else {}}
    for key in EXAMS:
        attempts = state.get(key)
        kept[key] = [a for a in attempts if recent(a)] if isinstance(attempts, list) else []
    return kept


def _students(s, class_id: str) -> list[dict]:
    """Exactly what the consent text on the join page lists, nothing more."""
    members = (
        s.query(User, SchoolMember.joined_at).join(SchoolMember, SchoolMember.user_id == User.id)
        .filter(SchoolMember.class_id == class_id).order_by(User.display_name, User.id).all()
    )
    maps = _account_maps(s, [u.id for u, _ in members])
    labs = dict(
        s.query(LabCompletion.user_id, func.count()).join(SchoolMember, SchoolMember.user_id == LabCompletion.user_id)
        .filter(SchoolMember.class_id == class_id, LabCompletion.completed_at >= SchoolMember.joined_at)
        .group_by(LabCompletion.user_id).all()
    )
    students = []
    for u, joined_at in members:
        progress = maps["progress"].get(u.id)
        item = _account_item(u, None, progress, maps["last_seen"].get(u.id), 0, None)
        state = _since(progress.state if progress else None, joined_at)
        students.append({
            **{k: item[k] for k in ("id", "display_name", "email", "last_active")},
            "lessons_passed": _lessons_passed(state),
            "labs_completed": labs.get(u.id, 0),
            "exams": _exam_scores(state),
        })
    return students


def _taught(s, user_id: str):
    """Running classes this user teaches. It stops when the class ends: scores
    are read live, so later access would show students' own study."""
    return s.query(SchoolClass).filter(
        SchoolClass.teacher_email.in_(verified_emails(s, user_id)),
        SchoolClass.ends_at > datetime.now(timezone.utc),
    )


@router.get("/school/teaching")
def teaching(user_id: str = Depends(require_user_id)) -> dict:
    with db.SessionLocal() as s:
        classes = _taught(s, user_id).order_by(SchoolClass.created_at.desc()).all()
        return {"classes": [
            {
                "id": c.id,
                "school_name": c.school_name,
                "class_name": c.class_name,
                "seats": c.seats,
                "ends_at": _utc(c.ends_at).isoformat(),
                "join_code": c.join_code,
                "students": _students(s, c.id),
            }
            for c in classes
        ]}


@router.post("/school/teaching/{class_id}/remove/{student_id}")
def remove_student(class_id: str, student_id: str, request: Request, user_id: str = Depends(require_user_id)) -> dict:
    """Free the seat and change the join link, so the student can only come
    back if someone gives them the new one."""
    with db.SessionLocal() as s:
        c = _taught(s, user_id).filter(SchoolClass.id == class_id).with_for_update().one_or_none()
        if c is None:
            raise HTTPException(status_code=404, detail="Class not found.")
        if not s.query(SchoolMember).filter_by(class_id=class_id, user_id=student_id).delete():
            raise HTTPException(status_code=404, detail="This student is not in the class.")
        c.join_code = secrets.token_urlsafe(16)
        s.commit()
    audit.record("class.student.remove", actor=user_id, target_user_id=student_id, details={"class_id": class_id}, request=request)
    return {"removed": True}
