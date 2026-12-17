#!/usr/bin/env python3
"""
notify.py — alert only when the daily chartbook update has a problem.

Same escalation as the pork chartbook and HPAI dashboard jobs:
  1st bad run                        → macOS banner
  2nd bad run in a row, or a crash   → louder banner + one Todoist task per streak
  first clean run after a bad streak → "Recovered" banner
Clean runs are silent. Todoist needs TODOIST_API_TOKEN and is skipped without it.

daily_update.py writes .run_status.json at every controlled exit. If that file
is missing or older than the run, the run crashed.

  python -m chartbook.notify --since <epoch> --exit-status <n> --log <path>
  python -m chartbook.notify --test
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import time
import urllib.request
from pathlib import Path

from .paths import REPO_ROOT

TITLE = "Egg & Broiler Chartbook"
STATUS_PATH = REPO_ROOT / ".run_status.json"
STATE_PATH = REPO_ROOT / ".alert_state.json"
TODOIST_TASKS_API = "https://api.todoist.com/api/v1/tasks"
ESCALATE_AFTER = 2


def write_run_status(problems, dry_run=False):
    STATUS_PATH.write_text(json.dumps(
        {"finished": time.time(), "dry_run": dry_run, "problems": list(problems)}, indent=2))


def load_json(path, default):
    try:
        return json.loads(Path(path).read_text())
    except (OSError, ValueError):
        return default


def send_banner(subtitle, message, sound):
    quoted = [json.dumps(text, ensure_ascii=False) for text in (message, TITLE, subtitle, sound)]
    script = "display notification {} with title {} subtitle {} sound name {}".format(*quoted)
    try:
        subprocess.run(["osascript", "-e", script], check=True, capture_output=True, timeout=20)
        return True
    except (subprocess.SubprocessError, OSError) as exc:
        print(f"  alert: banner failed: {exc}")
        return False


def create_todoist_task(content, description):
    """Returns True only when a task was created."""
    token = os.environ.get("TODOIST_API_TOKEN", "").strip()
    if not token:
        return False
    request = urllib.request.Request(
        TODOIST_TASKS_API, method="POST",
        data=json.dumps({"content": content, "description": description,
                         "priority": 3, "due_string": "today"}).encode(),
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=30):
            return True
    except OSError as exc:
        print(f"  alert: Todoist task failed: {exc}")
        return False


def alert(problems, crashed, log_path):
    state = load_json(STATE_PATH, {})
    streak, tasked = state.get("streak", 0), state.get("tasked", False)
    if not problems:
        if streak:
            send_banner("Recovered", f"Clean run after {streak} with problems.", "Glass")
        streak, tasked = 0, False
    else:
        streak += 1
        escalate = crashed or streak >= ESCALATE_AFTER
        more = f" (+{len(problems) - 1} more)" if len(problems) > 1 else ""
        subtitle = ("Run stopped before finishing" if crashed
                    else f"Still failing: {streak} runs in a row" if escalate
                    else "Today's update hit a problem")
        send_banner(subtitle, problems[0] + more, "Sosumi" if escalate else "Basso")
        if escalate and not tasked:
            tasked = create_todoist_task(
                f"Egg & broiler chartbook update: {len(problems)} problem(s)",
                "\n".join(f"- {p}" for p in problems)
                + f"\n\nFull detail: {log_path}\nThe live pages keep the last data that published.")
        print(f"  alert: {len(problems)} problem(s), {streak} run(s) in a row")
    STATE_PATH.write_text(json.dumps({"streak": streak, "tasked": tasked}))


def main():
    ap = argparse.ArgumentParser(description="Alert on chartbook update problems")
    ap.add_argument("--since", type=float, default=0.0, help="Epoch seconds the run started")
    ap.add_argument("--exit-status", type=int, default=0)
    ap.add_argument("--log", default="")
    ap.add_argument("--test", action="store_true", help="Send a sample banner and exit")
    args = ap.parse_args()

    if args.test:
        send_banner("Test: safe to dismiss", "Real alerts only appear when an update fails.", "Glass")
        return
    status = load_json(STATUS_PATH, {})
    if status.get("finished", 0) < args.since:
        tail = [line.strip() for line in Path(args.log).read_text(errors="replace").splitlines()
                if line.strip()][-1:] if args.log else []
        alert([f"Run crashed (exit {args.exit_status}): {''.join(tail)[:200]}"], True, args.log)
    elif not status.get("dry_run"):
        alert(status.get("problems", []), False, args.log)


if __name__ == "__main__":
    main()
