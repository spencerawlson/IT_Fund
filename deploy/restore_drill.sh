#!/usr/bin/env bash
# Restore drill (audit 2026-12-21, D-101): prove a backup restores, into a
# SCRATCH database only. This script refuses to restore over the production
# database: the target must differ from $DATABASE_URL and its database name
# must contain drill/restore/scratch/test. It never touches production.
#
# Usage:
#   RESTORE_TARGET_URL=postgresql://user:pass@localhost:5432/itfund_drill \
#     deploy/restore_drill.sh ~/backups/itfund/itfund-<stamp>.dump
#
# RESTORE_DRY_RUN=1 prints the plan and touches nothing.
# Record every drill (date, backup file, duration, result) in the log table
# in deploy/BACKUP_MONITORING.md — an unrecorded drill is not evidence.
set -euo pipefail

BACKUP_FILE="${1:?usage: restore_drill.sh <backup-file>}"
: "${RESTORE_TARGET_URL:?RESTORE_TARGET_URL must name a scratch database}"

if [ ! -f "$BACKUP_FILE" ]; then
  echo "restore_drill: backup file not found: $BACKUP_FILE" >&2
  exit 2
fi

# Verify integrity first when the sidecar is present.
if [ -f "$BACKUP_FILE.sha256" ]; then
  ( cd "$(dirname "$BACKUP_FILE")" && sha256sum -c "$(basename "$BACKUP_FILE").sha256" )
fi

normalize() {
  local u="$1"
  u="${u/postgresql+psycopg:\/\//postgresql://}"
  u="${u/postgresql+psycopg2:\/\//postgresql://}"
  u="${u/postgres:\/\//postgresql://}"
  printf '%s' "$u"
}
TARGET="$(normalize "$RESTORE_TARGET_URL")"
if [ -n "${DATABASE_URL:-}" ] && [ "$TARGET" = "$(normalize "$DATABASE_URL")" ]; then
  echo "restore_drill: REFUSING — target is the production DATABASE_URL" >&2
  exit 2
fi

# Database name = path component after the last '/', minus any query string.
DB_NAME="${TARGET##*/}"
DB_NAME="${DB_NAME%%\?*}"
case "$DB_NAME" in
  *drill*|*restore*|*scratch*|*test*) ;;
  *)
    echo "restore_drill: REFUSING — target database '$DB_NAME' does not look like a scratch DB (name must contain drill/restore/scratch/test)" >&2
    exit 2
    ;;
esac

if [ "${RESTORE_DRY_RUN:-}" = "1" ]; then
  echo "dry-run: would restore $BACKUP_FILE into scratch database '$DB_NAME'"
  exit 0
fi

START="$(date +%s)"
pg_restore --clean --if-exists --no-owner --dbname="$TARGET" "$BACKUP_FILE"
TABLES="$(psql "$TARGET" -tAc "SELECT count(*) FROM information_schema.tables WHERE table_schema='public'")"
USERS="$(psql "$TARGET" -tAc "SELECT count(*) FROM users" 2>/dev/null || echo 'n/a')"
ELAPSED="$(( $(date +%s) - START ))"
echo "restore_drill: OK — $TABLES public tables, users=$USERS, ${ELAPSED}s"
echo "restore_drill: now boot the backend against the scratch DB and curl /health/ready (see BACKUP_MONITORING.md), then record the drill."
