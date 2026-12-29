"""The clean-up of accounts deleted before 2026-12-28 (erase_deleted_accounts.py)."""
from datetime import datetime, timedelta, timezone

import pytest

import audit
import db
import erase_deleted_accounts as script
from db_models import AdminAuditLog, Identity, Progress, Review, Subscription, User

LONG_AGO = datetime.now(timezone.utc) - timedelta(days=90)


@pytest.fixture(autouse=True)
def _accounts(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "set")
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    with db.SessionLocal() as s:
        for uid, deleted_at in (("gone", LONG_AGO), ("live", None)):
            s.add(User(id=uid, display_name=uid, email=f"{uid}@example.com", deleted_at=deleted_at))
            s.flush()
            s.add(Identity(user_id=uid, provider="google", provider_subject=uid, email=f"{uid}@example.com"))
            s.add(Progress(user_id=uid, state={"xp": 1}))
            s.add(Review(user_id=uid, rating=5, body="Great labs", approved=True))
            s.add(Subscription(user_id=uid, stripe_customer_id=f"cus_{uid}", status="canceled"))
        s.commit()
    for uid in ("gone", "live"):
        audit.record("account.update", target_user_id=uid, details={"email": f"{uid}@example.com"})


def _held(uid):
    with db.SessionLocal() as s:
        rows = [s.query(m).filter_by(user_id=uid).count() for m in (Identity, Progress, Review)]
        log = s.query(AdminAuditLog).filter_by(target_user_id=uid).one()
        return s.get(User, uid).email, rows, log.details


def test_counts_without_changing_anything(capsys):
    assert script.main([]) == 0
    out = capsys.readouterr().out
    assert "nothing was changed" in out and "reviews" in out
    assert "gone" not in out  # counts only, never who
    assert _held("gone") == ("gone@example.com", [1, 1, 1], {"email": "gone@example.com"})


def test_erase_touches_only_deleted_accounts_and_can_run_again(capsys):
    assert script.main(["--erase"]) == 0
    assert _held("gone") == (None, [0, 0, 0], None)
    assert _held("live") == ("live@example.com", [1, 1, 1], {"email": "live@example.com"})
    with db.SessionLocal() as s:
        assert s.get(User, "gone").deleted_at.replace(tzinfo=timezone.utc) == LONG_AGO  # the original date stays
        assert s.get(Subscription, "gone") is not None  # payment records stay
    capsys.readouterr()
    assert script.main(["--erase"]) == 0
    assert "Nothing to erase" in capsys.readouterr().out


def test_refuses_without_a_database_or_with_a_typo(monkeypatch):
    assert script.main(["--erse"]) == 2
    monkeypatch.delenv("DATABASE_URL")
    assert script.main(["--erase"]) == 2
    assert _held("gone")[0] == "gone@example.com"
