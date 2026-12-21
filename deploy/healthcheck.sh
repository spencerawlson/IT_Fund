#!/usr/bin/env bash
# Health check + alert hook (audit 2026-12-21, D-101).
#
# Polls $HEALTH_URL (default the local readiness endpoint, which also pings
# the database). Exit 0 when healthy. On failure: logs to stderr (journald
# under the systemd unit) and, if $ALERT_WEBHOOK_URL is set, POSTs a small
# JSON {"text": ...} payload (Slack/Discord-style webhooks accept this).
# The webhook URL itself is never printed.
#
# A check that runs on the same host cannot report that host being down —
# pair this with an EXTERNAL monitor polling
# https://api.road2cissp.com/health/ready (see BACKUP_MONITORING.md).
set -uo pipefail

HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:8001/health/ready}"
TIMEOUT="${HEALTH_TIMEOUT_SECONDS:-10}"

if curl -fsS --max-time "$TIMEOUT" -o /dev/null "$HEALTH_URL"; then
  echo "healthcheck: OK $HEALTH_URL"
  exit 0
fi

MSG="IT_Fund health check FAILED for $HEALTH_URL at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
echo "healthcheck: $MSG" >&2
if [ -n "${ALERT_WEBHOOK_URL:-}" ]; then
  # Payload is fixed-shape JSON; MSG contains no quotes by construction.
  curl -fsS --max-time "$TIMEOUT" -H 'Content-Type: application/json' \
    -d "{\"text\": \"$MSG\"}" "$ALERT_WEBHOOK_URL" -o /dev/null \
    || echo "healthcheck: alert webhook POST also failed" >&2
fi
exit 1
