"""Startup migrations: idempotent, and safe under concurrent uvicorn workers.

Regression test for 2026-10-07: uvicorn --workers 2 runs the lifespan in every
worker, and with a pending migration both workers raced `alembic upgrade head`.
The loser crashed startup ("Child process failed to start, stopping the parent
process"), taking the whole backend down behind a healthy Cloudflare tunnel
(HTTP 502). _run_migrations now serializes Postgres workers with a
session-level advisory lock.
"""
from pathlib import Path
from unittest.mock import MagicMock, patch

from alembic.config import Config
from alembic.script import ScriptDirectory
from sqlalchemy import create_engine, text

import main

# The newest migration, read from the scripts so adding a migration doesn't break these tests.
HEAD = ScriptDirectory.from_config(Config(str(Path(__file__).resolve().parent / "alembic.ini"))).get_current_head()


def _alembic_version(url):
    eng = create_engine(url)
    try:
        with eng.connect() as conn:
            return conn.execute(text("SELECT version_num FROM alembic_version")).scalar()
    finally:
        eng.dispose()


def test_run_migrations_is_idempotent(tmp_path, monkeypatch):
    url = f"sqlite:///{tmp_path}/mig.db"
    monkeypatch.setenv("DATABASE_URL", url)
    main._run_migrations()
    main._run_migrations()  # second run: no-op, no error
    assert _alembic_version(url) == HEAD


def test_run_migrations_takes_advisory_lock_on_postgres(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "postgresql://u:p@localhost/db")
    calls = []
    fake_conn = MagicMock()
    fake_conn.execute.side_effect = lambda stmt: calls.append(str(stmt))
    fake_conn.__enter__.return_value = fake_conn
    fake_conn.__exit__.return_value = False
    fake_engine = MagicMock()
    fake_engine.connect.return_value = fake_conn

    upgraded = []
    with patch("sqlalchemy.create_engine", return_value=fake_engine) as mock_create, \
         patch("alembic.command.upgrade", side_effect=lambda cfg, rev: upgraded.append(rev)):
        main._run_migrations()

    mock_create.assert_called_once_with("postgresql://u:p@localhost/db")
    lock_idx = next(i for i, c in enumerate(calls) if "pg_advisory_lock" in c)
    unlock_idx = next(i for i, c in enumerate(calls) if "pg_advisory_unlock" in c)
    assert lock_idx < unlock_idx, "upgrade must run while holding the lock"
    assert upgraded == ["head"]
    fake_engine.dispose.assert_called_once()


def test_run_migrations_skips_lock_off_postgres(tmp_path, monkeypatch):
    url = f"sqlite:///{tmp_path}/nolock.db"
    monkeypatch.setenv("DATABASE_URL", url)
    with patch("sqlalchemy.create_engine") as mock_create:
        main._run_migrations()
    mock_create.assert_not_called()
    assert _alembic_version(url) == HEAD


def test_pr4_migration_is_chained_from_pr3_head():
    """PR 4: exactly one head, a NEW revision chained directly from the
    PR 3 head 5e1a7c3d9b20 (the data migration must sit on top of it).

    Phase 0 lab-hours extends the chain (a4c251994677, chained from the PR 4
    head 6e8f065cfbab), admin MFA (7b3e9d1c4a62) sits on top of that, and the
    Apple IAP migration (d9ec1c32ea1b) sits on top of admin MFA.

    PR #201's reviews migration (6d7d1e532c16) branched off f7a3c9d21e84
    instead of the then-head d9ec1c32ea1b, forking the chain into two heads.
    PR #202 resolved that the append-only way with the merge migration
    40c372bf6ca2 (no schema change), whose parents are the reviews branch
    and Apple IAP. PR #273's cancel-at-period-end migration
    (e8b41c7d2a90) sits on top of that merge. CISSP Phase 2's nullable
    mission lab_session_id migration (c15sp2027ph2) sits on top of that.
    The CISSP Exam Cram Kit purchases migration (ck2026122501) sits on top
    of that, then school classes (5c1a55e52701), their teacher email
    (7eac4e52701a) and voice switch (8d2f6b1c5270), then magic-link tokens
    (ml2026123001), then welcome email (wl2027010101) — so that is now the head, and both parent chains below the merge are pinned below.
    """
    from alembic.script import ScriptDirectory

    directory = ScriptDirectory.from_config(
        Config(str(Path(__file__).resolve().parent / "alembic.ini"))
    )
    heads = directory.get_heads()
    assert len(heads) == 1, f"expected exactly one head, got {heads}"
    head = heads[0]
    assert head != "5e1a7c3d9b20", "no migration exists on top of the PR 3 head"
    # Cram Kit purchases sits on CISSP Phase 2 nullable lab_session_id,
    # which sits on cancel-at-period-end, which sits on the merge
    # migration; chains below are unchanged.
    assert head == "wl2027010101", f"expected welcome email as head, got {head}"
    assert directory.get_revision(head).down_revision == "ml2026123001"
    assert directory.get_revision("ml2026123001").down_revision == "8d2f6b1c5270"
    assert directory.get_revision("8d2f6b1c5270").down_revision == "7eac4e52701a"
    assert directory.get_revision("7eac4e52701a").down_revision == "5c1a55e52701"
    assert directory.get_revision("5c1a55e52701").down_revision == "ck2026122501"
    assert directory.get_revision("ck2026122501").down_revision == "c15sp2027ph2"
    assert directory.get_revision("c15sp2027ph2").down_revision == "e8b41c7d2a90"
    assert directory.get_revision("e8b41c7d2a90").down_revision == "40c372bf6ca2"
    assert set(directory.get_revision("40c372bf6ca2").down_revision) == {
        "6d7d1e532c16",
        "d9ec1c32ea1b",
    }
    # Apple IAP branch: Apple IAP on top of admin MFA, chain below unchanged.
    assert directory.get_revision("d9ec1c32ea1b").down_revision == "7b3e9d1c4a62"
    assert directory.get_revision("7b3e9d1c4a62").down_revision == "a4c251994677"
    assert directory.get_revision("a4c251994677").down_revision == "6e8f065cfbab"
    assert directory.get_revision("6e8f065cfbab").down_revision == "5e1a7c3d9b20"
    # Reviews branch: reviews chains back to f7a3c9d21e84.
    assert directory.get_revision("6d7d1e532c16").down_revision == "f7a3c9d21e84"
