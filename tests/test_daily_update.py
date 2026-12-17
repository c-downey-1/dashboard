"""The guards that decide what the unattended daily run reports and publishes."""
import sqlite3
import unittest
from datetime import date
from unittest import mock

from chartbook import daily_update as job
from chartbook import fetch_errors
from chartbook.build_dashboard import _split_hatching_exports
from chartbook.clients.census_trade_client import parse_rows
from chartbook.schema import TABLES


class DailyUpdateTests(unittest.TestCase):
    def test_lost_history_is_caught_but_growth_is_not(self):
        days = list(range(100))
        old = {"eggs": {"dates": days, "price": days, "by_country": {"Italy": days}}}
        grown = {"eggs": {"dates": days + [100], "price": days + [100], "by_country": {"Cuba": days}}}
        self.assertEqual(job.shrunken_series(old, grown), [])
        blanked = {"eggs": {"dates": days, "price": days[:50] + [None] * 50, "by_country": {}}}
        self.assertEqual(job.shrunken_series(old, blanked), ["eggs/price (100 → 50 points)"])
        self.assertEqual(job.shrunken_series(old, {}), ["eggs/dates (100 → 0 points)"])

    def test_month_values_cover_through_month_end(self):
        self.assertEqual(job.covered_through("2026-09"), date(2026, 9, 30))
        self.assertEqual(job.covered_through("2026-11-23 15:00:00.000"), date(2026, 11, 23))

    def test_one_failing_source_does_not_stop_the_rest(self):
        ran = []
        def broken(conn): raise RuntimeError("boom")
        def quiet_failure(conn): fetch_errors.record("report 1: timed out"); fetch_errors.record("report 2: timed out")
        with mock.patch.object(job, "SOURCES", [("A", broken), ("B", quiet_failure), ("C", ran.append)]):
            problems = job.refresh(sqlite3.connect(":memory:"))
        self.assertEqual(problems, ["A: boom", "B: report 1: timed out (+1 more)"])
        self.assertEqual(len(ran), 1)

    def test_stale_source_is_reported(self):
        conn = sqlite3.connect(":memory:")
        conn.execute("CREATE TABLE t (d TEXT)")
        conn.execute("INSERT INTO t VALUES ('2026-12-01')")
        with mock.patch.object(job, "FRESHNESS", [("Eggs", "t", "d", "1", 8)]):
            self.assertEqual(job.stale_sources(conn, date(2026, 12, 9)), [])
            self.assertEqual(len(job.stale_sources(conn, date(2026, 12, 10))), 1)


class HatchingEggTests(unittest.TestCase):
    def test_census_rows_are_converted_and_units_checked(self):
        header = ["CTY_CODE", "CTY_NAME", "QTY_1_MO", "UNIT_QY1", "COMM_LVL", "time"]
        row = parse_rows([header, ["1220", "CANADA", "1856400", "DOZ", "HS10", "2026-09"]])[0]
        self.assertEqual((row["report_month"], row["geography_code"], row["value"]), ("2026-09", "1220", 1856.4))
        with self.assertRaisesRegex(ValueError, "unit"):
            parse_rows([header, ["1220", "CANADA", "1", "KG", "HS10", "2026-09"]])

    def test_split_leaves_months_without_census_data_blank(self):
        conn = sqlite3.connect(":memory:")
        conn.execute(TABLES["census_hatching_egg_exports"])
        conn.execute("INSERT INTO census_hatching_egg_exports VALUES ('2026-09', '-', 'TOTAL', 7.5, 'x', NULL)")
        table, hatching = _split_hatching_exports(conn, ["2011-12", "2026-09"], [9.0, 20.1])
        self.assertEqual(hatching, [None, 7.5])
        self.assertIsNone(table[0])
        self.assertAlmostEqual(table[1], 12.6)


if __name__ == "__main__":
    unittest.main()
