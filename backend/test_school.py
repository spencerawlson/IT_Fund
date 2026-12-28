"""School classes (school.py): seats, join link, consent, expiry, AI switch."""
import os
import sys
import threading
from datetime import datetime, timedelta, timezone
from pathlib import Path

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

import pytest
from fastapi import HTTPException
from fastapi.testclient import TestClient

import admin_testkit
import billing
import db
import enrollment
import main
import school
from db_models import ManualGrant, SchoolClass, SchoolMember, User
from labs import usage

admin = TestClient(main.app)
student = TestClient(main.app)


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()


def teardown_function():
    admin_testkit.clear(admin)
    student.cookies.clear()


def _in(days):
    return (datetime.now(timezone.utc) + timedelta(days=days)).isoformat()


def _make_class(**kw):
    admin_testkit.admin_login(admin)
    body = {"school_name": "Collège Test", "class_name": "AEC 1", "seats": 2, "ends_at": _in(30), **kw}
    r = admin.post("/api/admin/classes", json=body)
    assert r.status_code == 201, r.text
    return r.json()


def _join(c, email="s1@example.com", consent=True):
    uid = admin_testkit.site_sign_in(student, email)
    return uid, student.post(f"/api/school/join/{c['join_code']}", json={"consent": consent})


def test_joining_unlocks_access_and_ending_the_class_removes_it():
    c = _make_class()
    uid, r = _join(c)
    assert r.status_code == 200
    assert billing.is_subscribed(uid)
    status = student.get("/api/billing/status").json()
    assert (status["status"], status["provider"], status["school"]["class_name"]) == ("school", "school", "AEC 1")
    assert datetime.fromisoformat(status["current_period_end"]) == datetime.fromisoformat(c["ends_at"])

    assert admin.patch(f"/api/admin/classes/{c['id']}", json={"ends_at": _in(-1)}).json()["ended"] is True
    assert not billing.is_subscribed(uid)
    assert student.get("/api/billing/status").json()["subscribed"] is False
    assert _join(c, "late@example.com")[1].status_code == 410


def test_end_date_keeps_the_senders_time_zone():
    c = _make_class(ends_at="2030-01-31T23:59:59-05:00")
    assert datetime.fromisoformat(c["ends_at"]) == datetime(2030, 2, 1, 4, 59, 59, tzinfo=timezone.utc)


def test_consent_sign_in_and_a_valid_link_are_required():
    c = _make_class()
    assert student.post(f"/api/school/join/{c['join_code']}", json={"consent": True}).status_code == 401
    uid, r = _join(c, consent=False)
    assert r.status_code == 400 and not billing.is_subscribed(uid)
    assert student.post("/api/school/join/nope", json={"consent": True}).status_code == 404


def test_seats_are_limited_and_leaving_frees_one():
    c = _make_class(seats=1)
    uid, _ = _join(c)
    assert _join(c)[1].status_code == 200  # joining twice takes one seat
    assert _join(c, "s2@example.com")[1].status_code == 409
    assert student.get(f"/api/school/join/{c['join_code']}").json()["full"] is True

    admin_testkit.site_sign_in(student, "s1@example.com")
    assert student.get(f"/api/school/join/{c['join_code']}").json()["joined"] is True
    assert student.post(f"/api/school/leave/{c['join_code']}").json() == {"joined": False}
    assert not billing.is_subscribed(uid)
    assert _join(c, "s2@example.com")[1].status_code == 200


def test_seats_cannot_go_below_the_students_who_joined():
    c = _make_class()
    _join(c)
    _join(c, "s2@example.com")
    assert admin.patch(f"/api/admin/classes/{c['id']}", json={"seats": 1}).status_code == 400
    assert admin.patch(f"/api/admin/classes/{c['id']}", json={"seats": 5}).json()["seats"] == 5
    assert admin.get("/api/admin/classes").json()["items"][0]["seats_used"] == 2


def test_class_management_is_admin_only():
    c = _make_class()
    _join(c)
    assert student.get("/api/admin/classes").status_code == 401
    assert student.post("/api/admin/classes", json={}).status_code == 401
    assert student.patch(f"/api/admin/classes/{c['id']}", json={"seats": 9}).status_code == 401


@pytest.mark.parametrize("bad", [{"seats": 0}, {"school_name": "  "}, {"ends_at": "2030-01-01T00:00:00"}])
def test_invalid_classes_are_refused(bad):
    admin_testkit.admin_login(admin)
    body = {"school_name": "S", "class_name": "C", "seats": 1, "ends_at": _in(1), **bad}
    assert admin.post("/api/admin/classes", json=body).status_code == 422


def test_ai_is_off_until_the_school_approves_it(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "test")
    c = _make_class()
    uid, _ = _join(c)
    assert student.get("/api/ai/status").json()["enabled"] is False
    ask = {"mode": "chat", "question": "What is TCP?"}
    assert student.post("/api/ai/tutor", json=ask).status_code == 403
    speak = {"character": "cypher", "text": "Hello"}
    assert student.post("/api/voice/speak", json=speak).status_code == 403

    admin.patch(f"/api/admin/classes/{c['id']}", json={"ai_enabled": True})
    assert student.get("/api/ai/status").json()["enabled"] is True
    assert not billing.ai_blocked_by_school(uid)


def test_a_student_with_their_own_access_keeps_ai():
    uid, _ = _join(_make_class())
    assert billing.ai_blocked_by_school(uid)
    with db.SessionLocal() as s:
        s.add(ManualGrant(user_id=uid))
        s.commit()
    assert not billing.ai_blocked_by_school(uid)


def test_school_seats_use_no_founding_place():
    before = enrollment.summary()
    _join(_make_class())
    enrollment.reconcile()
    assert enrollment.summary() == before


def test_lab_hours_are_metered_from_the_day_the_student_joined():
    uid, _ = _join(_make_class(ends_at=_in(90)))
    now = datetime.now(timezone.utc)
    start, end = usage.current_window(uid, now + timedelta(days=45))
    assert end - start == timedelta(days=30)
    assert abs(start - (now + timedelta(days=30))) < timedelta(minutes=1)


def test_deleting_the_account_frees_the_seat():
    c = _make_class()
    uid, _ = _join(c)
    assert student.request("DELETE", "/api/account", json={"confirm": True}).status_code == 200
    uid2, _ = _join(c, "s2@example.com")
    assert admin.delete(f"/api/admin/accounts/{uid2}").status_code == 200
    assert admin.get("/api/admin/classes").json()["items"][0]["seats_used"] == 0


@pytest.mark.skipif(not os.getenv("SCHOOL_PG_URL"), reason="needs Postgres row locks (CI migrations job)")
def test_simultaneous_joins_never_oversell_a_class():
    db.configure(os.environ["SCHOOL_PG_URL"])
    db.init_db()  # the enrollment race test before this one in CI drops every table
    users = [f"race-school-{i}" for i in range(8)]
    with db.SessionLocal() as s:
        s.add_all(User(id=u, display_name=u) for u in users)
        c = SchoolClass(school_name="S", class_name="C", seats=3,
                        ends_at=datetime.now(timezone.utc) + timedelta(days=1))
        s.add(c)
        s.commit()
        class_id, code = c.id, c.join_code
    results, barrier = [], threading.Barrier(len(users))

    def join(uid):
        barrier.wait()
        try:
            school.join_class(code, school.JoinBody(consent=True), uid)
            results.append(200)
        except HTTPException as exc:
            results.append(exc.status_code)

    threads = [threading.Thread(target=join, args=(u,)) for u in users]
    [t.start() for t in threads]
    [t.join() for t in threads]
    assert sorted(results) == [200] * 3 + [409] * 5
    with db.SessionLocal() as s:
        assert s.query(SchoolMember).filter_by(class_id=class_id).count() == 3
