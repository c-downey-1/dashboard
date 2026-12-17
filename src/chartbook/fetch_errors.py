"""
fetch_errors.py — Collects fetch failures that the API clients survive.

The clients print a warning and return nothing when a request fails, so one bad
report doesn't stop a manual refresh. They also record it here, so the unattended
daily run can report the failure instead of looking clean.
"""

_errors = []


def record(message):
    _errors.append(str(message))


def drain():
    """Return the failures recorded since the last call, and clear them."""
    found = list(_errors)
    _errors.clear()
    return found
