#!/usr/bin/env bash
# Daily egg + broiler chartbook update, run by launchd (see deploy/README.md).
# All the logic is in chartbook.daily_update; this sets up the environment and logs.
set -uo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG="$HOME/egg_broiler_chartbook.log"

# launchd starts with a bare environment, so load the API keys from .zshrc.
eval "$(grep '^export ' "$HOME/.zshrc" 2>/dev/null || true)"

cd "$PROJECT_DIR" || exit 1
export PYTHONPATH="$PROJECT_DIR/src" PYTHONUNBUFFERED=1

echo "===== Egg + broiler chartbook update: $(date) =====" >> "$LOG"
START=$(date +%s)
python3 -m chartbook.daily_update "$@" >> "$LOG" 2>&1
STATUS=$?
# A separate step, so it still alerts when the update itself crashes.
python3 -m chartbook.notify --since "$START" --exit-status "$STATUS" --log "$LOG" >> "$LOG" 2>&1
echo "Exit status: $STATUS" >> "$LOG"
exit $STATUS
