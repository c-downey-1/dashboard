import sqlite3
import unittest

from chartbook.build_dashboard import build_retail_feature


class RetailFeatureRateTest(unittest.TestCase):
    def rates(self, rows):
        conn = sqlite3.connect(":memory:")
        conn.execute(
            "CREATE TABLE retail_metrics (slug_id, report_date, region, feature_rate)"
        )
        conn.executemany("INSERT INTO retail_metrics VALUES (2757, ?, ?, ?)", rows)
        return build_retail_feature(conn, 2757)["rate"]

    def test_small_percentage_is_not_read_as_a_decimal(self):
        self.assertEqual(self.rates([
            ("2023-03-24", "National", 0.5),
            ("2023-03-24", "Southeast", 1.9),
        ]), [0.5])

    def test_report_with_no_region_above_one_is_in_decimals(self):
        self.assertEqual(self.rates([
            ("2023-09-29", "National", 0.17),
            ("2023-09-29", "Southeast", 0.31),
        ]), [17.0])


if __name__ == "__main__":
    unittest.main()
