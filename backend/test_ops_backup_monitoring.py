"""Audit 2026-12-21 D-101: backup/monitoring code that lives in the repo.

Pins the readiness endpoint and the safety guards of the deploy scripts
(dry-run only — nothing here dumps, restores or touches a real database).
Production backup/monitor state is a host step; see
deploy/BACKUP_MONITORING.md, which must keep saying so honestly.
"""
import os
import subprocess
import sys
from pathlib import Path
from unittest import mock

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient
import db
import main

ROOT = backend_dir.parent
DEPLOY = ROOT / "deploy"
client = TestClient(main.app)


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()


def _run(script, env, *args):
    return subprocess.run(
        ["bash", str(DEPLOY / script), *args],
        env={**os.environ, **env}, capture_output=True, text=True, timeout=30)


def test_health_ready_ok_and_db_failure_is_503_without_detail():
    r = client.get("/health/ready")
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "db": "ok"}
    with mock.patch.object(db, "ping", side_effect=RuntimeError("secret-host")):
        r = client.get("/health/ready")
    assert r.status_code == 503
    assert "secret-host" not in r.text


def test_deploy_scripts_exist_executable_and_parse():
    for name in ("backup_db.sh", "restore_drill.sh", "healthcheck.sh"):
        path = DEPLOY / name
        assert path.exists(), name
        assert os.access(path, os.X_OK), f"{name} not executable"
        r = subprocess.run(["bash", "-n", str(path)],
                           capture_output=True, text=True)
        assert r.returncode == 0, r.stderr
    for name in ("itfund-backup.service", "itfund-backup.timer",
                 "itfund-healthcheck.service", "itfund-healthcheck.timer",
                 "BACKUP_MONITORING.md"):
        assert (DEPLOY / name).exists(), name


def test_backup_dry_run_never_prints_database_url():
    url = "postgresql+psycopg://itfund:s3cret-pw@localhost:5432/itfund"
    r = _run("backup_db.sh", {"DATABASE_URL": url, "BACKUP_DRY_RUN": "1"})
    assert r.returncode == 0, r.stderr
    assert "dry-run" in r.stdout
    assert "s3cret-pw" not in r.stdout + r.stderr


def test_restore_drill_refuses_production_and_non_scratch(tmp_path):
    dump = tmp_path / "itfund-test.dump"
    dump.write_bytes(b"not a real dump")
    prod = "postgresql://itfund:pw@localhost:5432/itfund"
    r = _run("restore_drill.sh",
             {"DATABASE_URL": prod, "RESTORE_TARGET_URL": prod,
              "RESTORE_DRY_RUN": "1"}, str(dump))
    assert r.returncode != 0
    assert "REFUSING" in r.stderr
    r = _run("restore_drill.sh",
             {"DATABASE_URL": prod,
              "RESTORE_TARGET_URL": "postgresql://itfund:pw@localhost:5432/production2",
              "RESTORE_DRY_RUN": "1"}, str(dump))
    assert r.returncode != 0
    assert "REFUSING" in r.stderr
    r = _run("restore_drill.sh",
             {"DATABASE_URL": prod,
              "RESTORE_TARGET_URL": "postgresql://itfund:pw@localhost:5432/itfund_drill",
              "RESTORE_DRY_RUN": "1"}, str(dump))
    assert r.returncode == 0, r.stderr
    assert "dry-run" in r.stdout
    assert "pw@" not in r.stdout + r.stderr


def test_healthcheck_success_and_failure_exit_codes(tmp_path):
    ok_file = tmp_path / "ok.txt"
    ok_file.write_text("ok")
    r = _run("healthcheck.sh", {"HEALTH_URL": ok_file.as_uri()})
    assert r.returncode == 0, r.stderr
    r = _run("healthcheck.sh",
             {"HEALTH_URL": "http://127.0.0.1:1/health/ready",
              "HEALTH_TIMEOUT_SECONDS": "2"})
    assert r.returncode == 1
    assert "FAILED" in r.stderr


def test_runbook_does_not_claim_production_backup_exists():
    text = (DEPLOY / "BACKUP_MONITORING.md").read_text(encoding="utf-8")
    assert "UNVERIFIED" in text
    assert "restore_drill.sh" in text
    assert "health/ready" in text
