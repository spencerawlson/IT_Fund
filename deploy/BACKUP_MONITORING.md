# Backup, restore and monitoring — runbook

Audit 2026-12-21, finding D-101 (High): *"No backup, restore, monitoring or
alerting evidence; single point of failure."*

## Honest status

**Implemented in this repo (code, tested):**

- `GET /health/ready` — readiness endpoint: process up **and** database
  answering (503 otherwise). `/health` and `/health/db` already existed.
- `deploy/backup_db.sh` — nightly `pg_dump` (custom format), atomic write,
  mode 600, sha256 sidecar, `pg_restore --list` verification before the dump
  is kept, retention pruning, optional off-host copy command hook. Never
  prints `DATABASE_URL`.
- `deploy/restore_drill.sh` — restores a backup into a **scratch** database
  only. It refuses the production `DATABASE_URL` and any target whose name
  does not contain `drill`/`restore`/`scratch`/`test`, verifies the sha256
  sidecar, and reports table/user counts and elapsed time.
- `deploy/healthcheck.sh` — polls the readiness endpoint, exits non-zero on
  failure, optionally POSTs `{"text": ...}` to `ALERT_WEBHOOK_URL`.
- `deploy/itfund-backup.{service,timer}` (nightly 03:30) and
  `deploy/itfund-healthcheck.{service,timer}` (every 5 minutes) — systemd
  **user** unit templates, matching `itfund-backend.service`.

**NOT done by this repo — host steps for Spencer (production state is
UNVERIFIED until these are run and the drill log below has a dated entry):**

No production backup, off-host copy, external monitor or alert is claimed to
exist. Merging this PR changes no host state.

## Targets (proposed, not yet measured)

- **RPO 24 h** — nightly dump; worst case loses one day of accounts,
  subscriptions and progress. Tighten with more frequent dumps or WAL
  archiving if that ever stops being acceptable.
- **RTO 4 h** — restore drill must prove the app boots against a restored
  database well inside this; record the measured time below.

## Host install (exact commands)

Adjust `~/IT_Fund` if the repo lives elsewhere (the existing units assume
`~/IT_Fund`; if it is `~/Projects/IT_Fund`, edit the `ExecStart` paths in the
two new `.service` files after copying).

```bash
cd ~/Projects/IT_Fund && git pull
mkdir -p ~/.config/systemd/user ~/backups/itfund
cp deploy/itfund-backup.service deploy/itfund-backup.timer \
   deploy/itfund-healthcheck.service deploy/itfund-healthcheck.timer \
   ~/.config/systemd/user/
systemctl --user daemon-reload
systemctl --user enable --now itfund-backup.timer itfund-healthcheck.timer
systemctl --user list-timers itfund-backup.timer itfund-healthcheck.timer
```

Optional settings go in `~/.config/itfund/backend.env` (already the
EnvironmentFile for these units; keep it `chmod 600`):

```bash
BACKUP_DIR=/home/spencer/backups/itfund
BACKUP_RETENTION_DAYS=14
# Off-host copy, run after each dump with $BACKUP_FILE set. Example with
# rclone to an encrypted remote (configure the remote first, off-repo):
BACKUP_OFFHOST_CMD='rclone copy "$BACKUP_FILE" remote:itfund-backups/'
# Alert webhook (Slack/Discord-style {"text": ...}); keep the URL secret:
ALERT_WEBHOOK_URL=https://hooks.example.invalid/replace-me
```

A local-only backup does not survive host or disk loss — the off-host copy
(encrypted at rest by the remote/restic/rclone crypt) is the step that makes
this a backup rather than a second copy on the same disk. Until
`BACKUP_OFFHOST_CMD` is set, `backup_db.sh` prints a warning on every run.

## First backup + restore drill (do this once, by hand)

```bash
# 1. Take a backup now (env file provides DATABASE_URL):
set -a; . ~/.config/itfund/backend.env; set +a
~/Projects/IT_Fund/deploy/backup_db.sh
ls -lh ~/backups/itfund/

# 2. Create a scratch database and restore into it:
sudo -u postgres createdb itfund_drill
RESTORE_TARGET_URL='postgresql://itfund:REPLACE@localhost:5432/itfund_drill' \
  ~/Projects/IT_Fund/deploy/restore_drill.sh ~/backups/itfund/itfund-<stamp>.dump

# 3. Boot the backend against the scratch DB on a spare port and check it:
cd ~/Projects/IT_Fund/backend
DATABASE_URL='postgresql+psycopg://itfund:REPLACE@localhost:5432/itfund_drill' \
  .venv/bin/uvicorn main:app --host 127.0.0.1 --port 8002 &
sleep 45 && curl -s http://127.0.0.1:8002/health/ready; echo
# stop the spare instance, then drop the scratch DB:
sudo -u postgres dropdb itfund_drill
```

Repeat the drill **quarterly** and after any backup-path change. Record
every drill below — the audit acceptance test is a dated drill log plus an
alert received from a deliberate health-check failure.

## External monitoring (host/account step)

The on-host healthcheck cannot report its own host being down. Point an
external uptime monitor (UptimeRobot, Better Stack, or similar) at:

```
https://api.road2cissp.com/health/ready
```

5-minute interval, alert to Spencer's email/phone on 2 consecutive failures.
Then prove it: stop the backend briefly (or point a test monitor at a dead
URL) and confirm the alert arrives. Record the date below.

## Failure playbook

- **Healthcheck failing, backend down:** `systemctl --user status
  itfund-backend`, `journalctl --user -u itfund-backend -n 100`, restart,
  re-check `/health/ready`.
- **Database lost/corrupt:** stop the backend, restore the newest verified
  dump into a fresh database with `pg_restore`, point `DATABASE_URL` at it,
  start the backend, verify `/health/ready` and a real sign-in, then take a
  fresh backup immediately.
- **Host lost:** rebuild per `deploy/README.md`, restore the newest off-host
  dump, re-point the Cloudflare tunnel. This is why the off-host copy matters.

## Drill / alert log (evidence — fill in on the host)

| Date | What | Backup file | Result | Duration | By |
|---|---|---|---|---|---|
| _(none yet — production backup UNVERIFIED)_ | | | | | |
