"""Checks the layer feed formula against Egg Industry Center published figures."""
import sqlite3
import unittest

from chartbook import ingest, layer_feed
from chartbook.clients.google_sheets_client import parse_layer_feed_rows
from chartbook.schema import TABLES


class LayerFeedTests(unittest.TestCase):
    def test_matches_eic_published_costs(self):
        # (date, corn $/ton, soybean meal $/ton, EIC published feed $/ton), December 2026 report
        for day, corn, soy, published in [
            ("2026-01-15", 172.26, 318.26, 223.11),
            ("2026-06-15", 171.12, 340.86, 227.55),
            ("2026-09-15", 181.09, 374.24, 241.92),
            ("2026-11-15", 152.60, 351.05, 217.13),
        ]:
            self.assertAlmostEqual(layer_feed.delivered_cost(day, corn, soy), published, delta=0.25)

    def test_assumption_years_carry_to_the_nearest_known_year(self):
        known = layer_feed.EIC_ASSUMPTIONS
        self.assertIs(layer_feed.assumptions_for("2022-08-26"), known[min(known)])
        self.assertIs(layer_feed.assumptions_for("2025-12-31"), known[2025])
        self.assertIs(layer_feed.assumptions_for("2026-01-02"), known[2026])
        self.assertIs(layer_feed.assumptions_for("2099-01-01"), known[max(known)])

    def test_sheet_rows_use_shared_formula_and_skip_unmatched_dates(self):
        rows = parse_layer_feed_rows([
            ["Corn", "Cents per bushel"],
            ["11/26/2026 23:58:00", "448", "4.48", "160", "", "11/26/2026 23:58:00", "350"],
            ["11/27/2026 23:58:00", "448", "", "", "", "", ""],
        ], "fixture")
        self.assertEqual([r["trade_date"] for r in rows], ["2026-11-26"])
        self.assertAlmostEqual(rows[0]["ration_cost"], layer_feed.delivered_cost("2026-11-26", 160, 350))

    def test_dates_missing_from_the_latest_sheet_are_recomputed(self):
        conn = sqlite3.connect(":memory:")
        conn.execute(TABLES["cme_feed_daily"])
        conn.execute("INSERT INTO cme_feed_daily (trade_date, corn_per_ton, soymeal_per_ton, ration_cost)"
                     " VALUES ('2025-11-28', 160, 324, 179)")
        ingest.store_layer_feed(conn, layer_feed.build_rows({"2025-12-01": (159, 319)}, "fixture", None))
        cost = dict(conn.execute("SELECT trade_date, ration_cost FROM cme_feed_daily"))
        self.assertAlmostEqual(cost["2025-11-28"], layer_feed.delivered_cost("2025-11-28", 160, 324))


if __name__ == "__main__":
    unittest.main()
