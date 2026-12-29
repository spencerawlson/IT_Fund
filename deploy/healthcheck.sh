#!/usr/bin/env bash
# Health check + alert hook (audit 2026-12-21, D-101).
# Polls $HEALTH_URL (default local readiness, which also pings the DB) and
# checks backup freshness. Alerts once per state change (down/recovered)
# via deploy/alert.sh — no 5-minute spam.
# Same-host check cannot report host down: pair with EXTERNAL monitor on
# https://api.road2cissp.com/health/ready (see BACKUP_MONITORING.md).
set -uo pipefail
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:8001/health/ready}"
TIMEOUT="${HEALTH_TIMEOUT_SECONDS:-10}"
STATE="${HEALTH_STATE:-$HOME/.cache/itfund-health.state}"
DIR="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$(dirname "$STATE")"
PREV="$(cat "$STATE" 2>/dev/null || echo unknown)"
RC=0
if curl -fsS --max-time "$TIMEOUT" -o /dev/null "$HEALTH_URL"; then
  echo "healthcheck: OK $HEALTH_URL"
  [ "$PREV" = "down" ] && "$DIR/alert.sh" "IT_Fund health RECOVERED: $HEALTH_URL ok at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo ok > "$STATE"
else
  MSG="IT_Fund health check FAILED for $HEALTH_URL at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "healthcheck: $MSG" >&2
  [ "$PREV" = "down" ] || "$DIR/alert.sh" "$MSG"
  echo down > "$STATE"
  RC=1
fi
if [ "${HEALTH_SKIP_BACKUP_FRESHNESS:-}" != "1" ]; then
  "$DIR/backup_freshness.sh" || RC=1
fi
exit $RC
