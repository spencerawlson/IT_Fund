#!/usr/bin/env bash
# Shared alert hook: deploy/alert.sh "<message>"
# POSTs {"text": message} to $ALERT_WEBHOOK_URL if set (Slack/Discord-style).
# No-op (exit 0) when unset, so callers never fail because alerting is not
# configured yet. The webhook URL is never printed.
set -uo pipefail
MSG="${1:-IT_Fund alert}"
echo "alert: $MSG" >&2
if [ -n "${ALERT_WEBHOOK_URL:-}" ]; then
  # Escape backslash/quote for JSON; messages are ours, keep it simple+safe.
  ESC=$(printf '%s' "$MSG" | sed 's/\\/\\\\/g; s/"/\\"/g')
  curl -fsS --max-time "${ALERT_TIMEOUT_SECONDS:-10}" \
    -H 'Content-Type: application/json' \
    -d "{\"text\": \"$ESC\"}" "$ALERT_WEBHOOK_URL" -o /dev/null \
    || echo "alert: webhook POST failed" >&2
fi
exit 0
