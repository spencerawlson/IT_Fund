#!/usr/bin/env bash
# Backup freshness check: alert if the newest dump is older than
# $BACKUP_MAX_AGE_HOURS (default 26h — nightly 03:30 + slack). A backup job
# that silently stopped is the classic failure; this catches it.
# Exit 0 fresh, 1 stale/missing. State file dedupes repeat alerts.
set -uo pipefail
BACKUP_DIR="${BACKUP_DIR:-$HOME/backups/itfund}"
MAX_HOURS="${BACKUP_MAX_AGE_HOURS:-26}"
STATE="${BACKUP_FRESHNESS_STATE:-$HOME/.cache/itfund-backup-freshness.state}"
mkdir -p "$(dirname "$STATE")"
NEWEST=$(find "$BACKUP_DIR" -maxdepth 1 -type f \( -name 'itfund-*.dump' -o -name 'itfund-*.sqlite3' \) -printf '%T@ %p\n' 2>/dev/null | sort -nr | head -1)
NOW=$(date +%s)
if [ -z "$NEWEST" ]; then
  MSG="IT_Fund backup MISSING: no dumps in $BACKUP_DIR at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "backup_freshness: $MSG" >&2
  [ "$(cat "$STATE" 2>/dev/null)" = "missing" ] || "$(dirname "$0")/alert.sh" "$MSG"
  echo missing > "$STATE"; exit 1
fi
MTIME=${NEWEST%% *}; MTIME=${MTIME%.*}
AGE_H=$(( (NOW - MTIME) / 3600 ))
if [ "$AGE_H" -gt "$MAX_HOURS" ]; then
  MSG="IT_Fund backup STALE: newest dump is ${AGE_H}h old (limit ${MAX_HOURS}h) at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "backup_freshness: $MSG" >&2
  [ "$(cat "$STATE" 2>/dev/null)" = "stale" ] || "$(dirname "$0")/alert.sh" "$MSG"
  echo stale > "$STATE"; exit 1
fi
if [ "$(cat "$STATE" 2>/dev/null)" != "ok" ] && [ -f "$STATE" ]; then
  "$(dirname "$0")/alert.sh" "IT_Fund backup RECOVERED: newest dump ${AGE_H}h old"
fi
echo ok > "$STATE"
echo "backup_freshness: OK newest dump ${AGE_H}h old (limit ${MAX_HOURS}h)"
exit 0
