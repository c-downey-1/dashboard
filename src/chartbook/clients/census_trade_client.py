"""
census_trade_client.py — U.S. hatching-egg exports from the Census trade API.

USDA ERS "shell-egg exports" add together three Census Schedule B codes:
0407.11 (fertilized chicken eggs for incubation), 0407.21 (fresh table eggs)
and 0407.90 (preserved or cooked). Census is the only source that splits out
the hatching eggs, so we fetch 0407.11 and subtract it from the ERS series.
"""

from __future__ import annotations

import json
import os
from datetime import date
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

EXPORTS_URL = "https://api.census.gov/data/timeseries/intltrade/exports/hs"
HATCHING_EGG_CODE = "0407110000"
FIRST_MONTH = "2012-01"     # 0407.11 was introduced in the 2012 tariff schedule
WORLD_CODE = "-"            # Census code for "TOTAL FOR ALL COUNTRIES"


def parse_rows(payload):
    """Turn the API's header-plus-rows JSON into table rows (dozens → 1,000 dozen)."""
    header, *records = payload
    month, code, name, quantity, unit = (
        header.index(k) for k in ("time", "CTY_CODE", "CTY_NAME", "QTY_1_MO", "UNIT_QY1")
    )
    rows = []
    for record in records:
        if record[unit] != "DOZ":
            raise ValueError(f"Unexpected Census egg unit: {record[unit]!r}")
        rows.append({
            "report_month": record[month],
            "geography_code": record[code],
            "geography_name": record[name],
            "value": float(record[quantity]) / 1000.0,
            "unit": "1,000 dozen",
        })
    return rows


def fetch_hatching_egg_exports(start_month=FIRST_MONTH):
    """Monthly hatching-egg exports by country, plus the world total."""
    key = os.environ.get("CENSUS_API_KEY", "").strip()
    if not key:
        raise RuntimeError("CENSUS_API_KEY not set")
    query = urlencode({
        "get": "CTY_CODE,CTY_NAME,QTY_1_MO,UNIT_QY1",
        "COMM_LVL": "HS10",
        "E_COMMODITY": HATCHING_EGG_CODE,
        "SUMMARY_LVL": "DET",
        "time": f"from {start_month} to {date.today():%Y-%m}",
        "key": key,
    })
    request = Request(f"{EXPORTS_URL}?{query}", headers={"Accept": "application/json"})
    try:
        with urlopen(request, timeout=120) as response:
            body = response.read().decode()
    except HTTPError as exc:
        raise RuntimeError(f"Census trade API returned HTTP {exc.code}") from None
    try:
        payload = json.loads(body)
    except ValueError:
        raise RuntimeError("Census trade API did not return JSON (bad key or outage)") from None
    return parse_rows(payload)
