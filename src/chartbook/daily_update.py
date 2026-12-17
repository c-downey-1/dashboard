#!/usr/bin/env python3
"""
daily_update.py — unattended daily refresh of the egg and broiler chartbooks.

Both pages read docs/data.json, so one run covers both:

  1. Fast-forward to origin/main.
  2. Refresh every source. Each is isolated, so one failure never stops the rest.
  3. Check that no source has gone stale while reporting success.
  4. Rebuild docs/data.json. If the figures changed, commit that one file, push,
     and wait for GitHub Pages to republish.
  5. Write .run_status.json for notify.py, which alerts only on problems.

A run refreshes its data but holds back publishing when that could put something
wrong online: uncommitted code, unpushed commits, or a series that lost history.

Usage:
  python -m chartbook.daily_update             # full run
  python -m chartbook.daily_update --dry-run   # refresh and build, don't publish
"""

from __future__ import annotations

import argparse
import calendar
import json
import os
import re
import socket
import subprocess
import sys
import time
from datetime import date

from . import build_dashboard, db, fetch_errors, ingest, notify
from .paths import REPO_ROOT

DATA_JSON = "docs/data.json"
LOCK_PATH = REPO_ROOT / ".daily_update.lock"
PAGES_POLL_SECONDS = 15
PAGES_TIMEOUT_SECONDS = 600
# These change on every build, so they don't count as new data.
VOLATILE_KEYS = ("updated", "data_freshness")

# A stalled government server raises after this long instead of hanging the job.
socket.setdefaulttimeout(120)

# BLS is left out: it needs a key we don't have, and FRED carries the same series.
SOURCES = [
    ("USDA AMS market reports", ingest.update_mars),
    ("USDA NASS", ingest.update_nass),
    ("FRED", ingest.update_fred),
    ("Avian influenza detections", ingest.update_hpai),
    ("Broiler hatchability", ingest.update_broiler_hatchability),
    ("Cage-free flock report", ingest.update_cage_free_composition),
    ("USDA ERS trade", ingest.update_ers_trade),
    ("Census hatching-egg exports", ingest.ingest_hatching_egg_exports),
    ("Layer feed prices", ingest.update_cme_feed),
]

# (label, table, date column, filter, most days the newest value may trail today).
# Limits are each report's normal publishing gap since December 2024 plus slack.
# HPAI has no limit: long quiet spells are normal, and its own job checks it.
FRESHNESS = [
    ("Shell egg index (AMS 2843)", "egg_prices", "report_date", "slug_id = 2843", 8),
    ("New York shell eggs (AMS 2734)", "egg_prices", "report_date", "slug_id = 2734", 8),
    ("Breaking stock (AMS 3888)", "egg_prices", "report_date", "slug_id = 3888", 8),
    ("Regional shell eggs (AMS 2848)", "egg_prices", "report_date", "slug_id = 2848", 16),
    ("Egg products (AMS 2842)", "egg_prices", "report_date", "slug_id = 2842", 16),
    ("Egg inventory (AMS 1427)", "egg_inventory", "report_date", "1", 16),
    ("Eggs processed (AMS 1665)", "eggs_processed", "report_date", "1", 30),
    ("Cold storage (AMS 1624)", "cold_storage", "report_date", "1", 16),
    ("Weekly chicken (AMS 3646)", "chicken_wholesale", "report_date", "slug_id = 3646", 16),
    ("Monthly chicken (AMS 3649)", "chicken_wholesale", "report_date", "slug_id = 3649", 80),
    ("Retail chicken (AMS 2756)", "retail_prices", "report_date", "slug_id = 2756", 16),
    ("Retail eggs (AMS 2757)", "retail_prices", "report_date", "slug_id = 2757", 16),
    ("Illinois production costs (AMS 3195)", "farm_input_prices", "report_date", "slug_id = 3195", 25),
    ("NASS releases", "nass_data", "load_time", "1", 35),
    ("Diesel (FRED)", "fred_series", "observation_date", "series_id = 'GASDESW'", 18),
    ("Retail egg price (FRED)", "fred_series", "observation_date", "series_id = 'APU0000708111'", 85),
    ("Broiler hatchability", "broiler_hatchability", "release_date", "1", 20),
    ("Cage-free flock", "cage_free_flock_composition", "report_month", "1", 50),
    ("ERS egg trade", "ers_trade_totals", "report_month", "commodity = 'egg'", 100),
    ("Census hatching-egg exports", "census_hatching_egg_exports", "report_month", "1", 100),
    ("Layer feed prices", "cme_feed_daily", "trade_date", "1", 8),
]


# ── Refresh ──────────────────────────────────────────────────────────────

def refresh(conn):
    """Update every source; return a list of problems."""
    problems = []
    for label, update in SOURCES:
        fetch_errors.drain()
        try:
            update(conn)
        except Exception as exc:  # noqa: BLE001 — one source must not stop the rest
            conn.rollback()
            fetch_errors.record(exc or type(exc).__name__)
        failures = fetch_errors.drain()
        if failures:
            more = f" (+{len(failures) - 1} more)" if len(failures) > 1 else ""
            problems.append(f"{label}: {failures[0]}{more}")
    return problems


def covered_through(value):
    """Last day a stored date covers: a 'YYYY-MM' value runs to the month's end."""
    if len(value) == 7:
        year, month = int(value[:4]), int(value[5:])
        return date(year, month, calendar.monthrange(year, month)[1])
    return date.fromisoformat(value[:10])


def stale_sources(conn, today=None):
    """Sources whose newest value is older than their normal publishing gap."""
    today = today or date.today()
    problems = []
    for label, table, column, where, limit in FRESHNESS:
        newest = conn.execute(f"SELECT MAX({column}) FROM {table} WHERE {where}").fetchone()[0]
        if not newest:
            problems.append(f"{label}: no data stored")
            continue
        lag = (today - covered_through(newest)).days
        if lag > limit:
            problems.append(f"{label}: newest data is {newest[:10]}, {lag} days old (limit {limit})")
    return problems


# ── Compare builds ───────────────────────────────────────────────────────

def figures(data):
    return {k: v for k, v in data.items() if k not in VOLATILE_KEYS}


def shrunken_series(old, new, path=""):
    """Paths of series that lost more than 10% of their points.

    A named series may drop out (export partners rotate with their ranking), but
    losing a section's dates means the section itself is gone.
    """
    if isinstance(old, dict):
        new = new if isinstance(new, dict) else {}
        return [p for k, v in old.items() if k in new or k == "dates" or isinstance(v, dict)
                for p in shrunken_series(v, new.get(k), f"{path}/{k}")]
    if isinstance(old, list):
        had, has = (sum(v is not None for v in series or []) for series in (old, new))
        if had >= 20 and has < 0.9 * had:
            return [f"{path.lstrip('/')} ({had} → {has} points)"]
    return []


# ── Git and GitHub Pages ─────────────────────────────────────────────────

def git(*args):
    return subprocess.run(["git", "-C", str(REPO_ROOT), *args], capture_output=True, text=True)


def restore_data_json():
    git("checkout", "HEAD", "--", DATA_JSON)


def sync_with_origin():
    """Fast-forward to origin/main. Returns a problem string or None."""
    if git("fetch", "origin", "main").returncode != 0:
        return "Git: could not reach GitHub"
    if git("rev-list", "--count", "HEAD..origin/main").stdout.strip() == "0":
        return None
    restore_data_json()     # generated, and about to be rebuilt
    merge = git("merge", "--ff-only", "origin/main")
    if merge.returncode != 0:
        return f"Git: could not fast-forward to origin/main: {last_line(merge)}"
    return None


def publish_blocker():
    """Why this checkout shouldn't publish right now, or None."""
    branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
    if branch != "main":
        return f"checkout is on '{branch}', not main"
    edited = [line[3:] for line in git("status", "--porcelain", "--untracked-files=no").stdout.splitlines()
              if line[3:] != DATA_JSON]
    if edited:
        more = f" (+{len(edited) - 1} more)" if len(edited) > 1 else ""
        return f"uncommitted changes in {edited[0]}{more}"
    ahead = git("rev-list", "--count", "origin/main..HEAD").stdout.strip()
    if ahead != "0":
        return f"{ahead} local commit(s) not pushed yet"
    return None


def last_line(result):
    lines = (result.stderr.strip() or result.stdout.strip()).splitlines()
    return lines[-1] if lines else f"exit {result.returncode}"


def commit_and_push():
    """Commit docs/data.json alone and push. Returns (commit hash, problem)."""
    message = f"Update chartbook data — {date.today():%B %d, %Y}"
    commit = git("commit", "-m", message, "--", DATA_JSON)
    if commit.returncode != 0:
        return None, f"Git commit failed: {last_line(commit)}"
    sha = git("rev-parse", "HEAD").stdout.strip()
    push = git("push", "origin", "main")
    if push.returncode != 0:
        # Undo our own commit so a failed push can't block or diverge tomorrow's run.
        git("reset", "--soft", "HEAD~1")
        git("reset", "-q", "HEAD", "--", DATA_JSON)
        return None, f"Git push failed: {last_line(push)}"
    return sha, None


def pages_build(owner, repo):
    """Latest GitHub Pages build, read with the repo owner's gh login."""
    env = dict(os.environ)
    token = subprocess.run(["gh", "auth", "token", "--user", owner], capture_output=True, text=True)
    if token.returncode == 0 and token.stdout.strip():
        env["GH_TOKEN"] = token.stdout.strip()
    result = subprocess.run(["gh", "api", f"repos/{owner}/{repo}/pages/builds/latest"],
                            capture_output=True, text=True, env=env)
    if result.returncode != 0:
        raise RuntimeError(last_line(result))
    return json.loads(result.stdout)


def wait_for_pages(sha):
    """Wait until GitHub Pages serves this commit. Returns a problem or None.

    A push can succeed while the Pages deploy fails, leaving the live site stale.
    """
    match = re.search(r"github\.com[:/]+([^/]+)/(.+?)(?:\.git)?/?$",
                      git("remote", "get-url", "origin").stdout.strip())
    if not match:
        return "Pages: origin is not a GitHub remote"
    deadline = time.monotonic() + PAGES_TIMEOUT_SECONDS
    while time.monotonic() < deadline:
        try:
            build = pages_build(*match.groups())
        except (RuntimeError, ValueError, OSError) as exc:
            return f"Pages: could not confirm the site updated: {exc}"
        if build.get("commit") == sha:
            if build.get("status") == "built":
                return None
            if build.get("status") not in ("queued", "building"):
                return f"Pages: build {build.get('status')} for {sha[:7]}"
        time.sleep(PAGES_POLL_SECONDS)
    return f"Pages: site not confirmed updated after {PAGES_TIMEOUT_SECONDS // 60} minutes"


# ── Run ──────────────────────────────────────────────────────────────────

def run(dry_run=False, db_path=None):
    """Do one update. Returns (outcome, problems)."""
    problems = []
    if not dry_run:
        sync_problem = sync_with_origin()
        if sync_problem:
            problems.append(sync_problem)

    conn = db.init_db(db_path)
    try:
        problems += refresh(conn)
        problems += stale_sources(conn)
        published = json.loads(git("show", f"HEAD:{DATA_JSON}").stdout)
        try:
            built = build_dashboard.build_data_json(conn)
        except Exception as exc:  # noqa: BLE001
            restore_data_json()
            return "build failed; nothing published", problems + [f"Build failed: {exc}"]
    finally:
        conn.close()

    built = json.loads(json.dumps(built))     # same types as the published file
    if figures(built) == figures(published):
        restore_data_json()
        return "no figures changed; nothing to publish", problems

    changed = sorted(k for k in figures(built) if built[k] != published.get(k))
    print(f"\n  Changed: {', '.join(changed)}")
    if dry_run:
        return "dry run; data.json rebuilt but not published", problems

    lost = shrunken_series(figures(published), built)
    blocker = f"{len(lost)} series lost history, starting with {lost[0]}" if lost else publish_blocker()
    if blocker:
        return "not published", problems + [f"Publishing held: {blocker}"]

    sha, problem = commit_and_push()
    if problem:
        return "not published", problems + [problem]
    problem = wait_for_pages(sha)
    return f"published {sha[:7]}", problems + ([problem] if problem else [])


def acquire_lock():
    """Take the run lock, reclaiming it if the process that held it is gone."""
    for _ in range(2):
        try:
            handle = os.open(LOCK_PATH, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        except FileExistsError:
            try:
                os.kill(int(LOCK_PATH.read_text()), 0)
                return False
            except (ValueError, ProcessLookupError, FileNotFoundError):
                LOCK_PATH.unlink(missing_ok=True)
                continue
            except PermissionError:
                return False
        os.write(handle, str(os.getpid()).encode())
        os.close(handle)
        return True
    return False


def main():
    ap = argparse.ArgumentParser(description="Daily egg and broiler chartbook update")
    ap.add_argument("--dry-run", action="store_true", help="Refresh and build, but don't commit or push")
    ap.add_argument("--db", default=None, help="Path to SQLite database (default: chartbook.db)")
    args = ap.parse_args()

    if not acquire_lock():
        outcome, problems = "skipped", ["Skipped: an earlier run is still going"]
    else:
        try:
            outcome, problems = run(dry_run=args.dry_run, db_path=args.db)
        finally:
            LOCK_PATH.unlink(missing_ok=True)

    print(f"\nRESULT: {outcome}")
    for problem in problems:
        print(f"  ! {problem}")
    notify.write_run_status(problems, dry_run=args.dry_run)
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
