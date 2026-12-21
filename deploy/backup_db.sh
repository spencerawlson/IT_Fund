#!/usr/bin/env bash
# Nightly database backup for the IT_Fund backend (audit 2026-12-21, D-101).
#
# What this does, and only this:
#   1. pg_dump (custom format) of $DATABASE_URL into $BACKUP_DIR, atomically
#      (temp file + rename), mode 600, with a .sha256 sidecar.
#   2. Verifies the dump is readable (pg_restore --list) before keeping it.
#   3. Prunes dumps older than $BACKUP_RETENTION_DAYS (default 14).
#   4. If $BACKUP_OFFHOST_CMD is set, runs it with the dump path in $BACKUP_FILE
#      (e.g. an rclone/restic copy to off-host storage). A local-only backup
#      does not survive host/disk loss — see deploy/BACKUP_MONITORING.md.
#
# It never prints $DATABASE_URL (it contains the password).
# BACKUP_DRY_RUN=1 prints the plan and touches nothing.
set -euo pipefail

: "${DATABASE_URL:?DATABASE_URL must be set (source the backend env file)}"
BACKUP_DIR="${BACKUP_DIR:-$HOME/backups/itfund}"
RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-14}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"

case "$DATABASE_URL" in
  postgres://*|postgresql://*|postgresql+psycopg://*|postgresql+psycopg2://*)
    # pg_dump does not understand SQLAlchemy driver suffixes.
    PG_URL="${DATABASE_URL/postgresql+psycopg:\/\//postgresql://}"
    PG_URL="${PG_URL/postgresql+psycopg2:\/\//postgresql://}"
    KIND="postgres"
    ;;
  sqlite:///*)
    KIND="sqlite"
    SQLITE_PATH="${DATABASE_URL#sqlite:///}"
    ;;
  *)
    echo "backup_db: unsupported DATABASE_URL scheme" >&2
    exit 2
    ;;
esac

if [ "$KIND" = "postgres" ]; then
  OUT="$BACKUP_DIR/itfund-$STAMP.dump"
else
  OUT="$BACKUP_DIR/itfund-$STAMP.sqlite3"
fi

if [ "${BACKUP_DRY_RUN:-}" = "1" ]; then
  echo "dry-run: kind=$KIND out=$OUT retention_days=$RETENTION_DAYS offhost=$([ -n "${BACKUP_OFFHOST_CMD:-}" ] && echo set || echo unset)"
  exit 0
fi

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"
TMP="$OUT.tmp.$$"
trap 'rm -f "$TMP"' EXIT

if [ "$KIND" = "postgres" ]; then
  pg_dump --format=custom --no-owner --file="$TMP" "$PG_URL"
  # A dump pg_restore cannot list is not a backup; fail before keeping it.
  pg_restore --list "$TMP" > /dev/null
else
  # Dev-only path (production is Postgres): consistent copy via sqlite3.
  sqlite3 "$SQLITE_PATH" ".backup '$TMP'"
fi

chmod 600 "$TMP"
mv "$TMP" "$OUT"
trap - EXIT
( cd "$BACKUP_DIR" && sha256sum "$(basename "$OUT")" > "$(basename "$OUT").sha256" )
chmod 600 "$OUT.sha256"
echo "backup_db: wrote $OUT ($(stat -c%s "$OUT" 2>/dev/null || stat -f%z "$OUT") bytes)"

if [ -n "${BACKUP_OFFHOST_CMD:-}" ]; then
  BACKUP_FILE="$OUT" bash -c "$BACKUP_OFFHOST_CMD"
  echo "backup_db: off-host copy command completed"
else
  echo "backup_db: WARNING no BACKUP_OFFHOST_CMD set — backup is local-only" >&2
fi

# Retention: only our own dump files, never anything else in the directory.
find "$BACKUP_DIR" -maxdepth 1 -type f \
  \( -name 'itfund-*.dump' -o -name 'itfund-*.dump.sha256' \
     -o -name 'itfund-*.sqlite3' -o -name 'itfund-*.sqlite3.sha256' \) \
  -mtime "+$RETENTION_DAYS" -delete
echo "backup_db: pruned dumps older than $RETENTION_DAYS days"
