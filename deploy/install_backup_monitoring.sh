#!/usr/bin/env bash
# One-paste host install for backup + monitoring (FedServ).
#   cd ~/Projects/IT_Fund && git pull && deploy/install_backup_monitoring.sh
# Idempotent. Detects the repo path from this script's location and rewrites
# the unit ExecStart paths to match (units ship with %h/IT_Fund placeholder;
# FedServ checkout is ~/Projects/IT_Fund). Enables timers, takes a first
# backup, runs health + freshness checks, prints timer status.
# Does NOT set secrets: BACKUP_OFFHOST_CMD / ALERT_WEBHOOK_URL go in
# ~/.config/itfund/backend.env by hand (dashboard-to-server, never chat).
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
UNIT_DIR="$HOME/.config/systemd/user"
mkdir -p "$UNIT_DIR" "$HOME/backups/itfund" "$HOME/.cache"
for u in itfund-backup.service itfund-backup.timer \
         itfund-healthcheck.service itfund-healthcheck.timer \
         itfund-backup-failure.service; do
  # Rewrite placeholder repo path to the real checkout path.
  sed "s|%h/IT_Fund|$REPO|g" "$REPO/deploy/$u" > "$UNIT_DIR/$u"
  echo "installed $u (repo: $REPO)"
done
systemctl --user daemon-reload
systemctl --user enable --now itfund-backup.timer itfund-healthcheck.timer
echo "--- first backup ---"
set -a; . "$HOME/.config/itfund/backend.env"; set +a
"$REPO/deploy/backup_db.sh"
ls -lh "$HOME/backups/itfund/" | tail -5
echo "--- health + freshness ---"
"$REPO/deploy/healthcheck.sh" || true
"$REPO/deploy/backup_freshness.sh" || true
echo "--- timers ---"
systemctl --user list-timers itfund-backup.timer itfund-healthcheck.timer --no-pager
echo "Done. Still yours: set BACKUP_OFFHOST_CMD + ALERT_WEBHOOK_URL in"
echo "~/.config/itfund/backend.env, external uptime monitor, restore drill"
echo "(see deploy/BACKUP_MONITORING.md)."
