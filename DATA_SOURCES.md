# Chartbook Data Sources

Quick reference for all data feeds, their update frequencies, and which dashboard charts they power.

---

## MARS Reports (USDA AMS Market News)

| Slug | Report Name | Table | Frequency | Dashboard Chart(s) |
|------|------------|-------|-----------|-------------------|
| **2843** | Daily National Shell Egg Index | `egg_prices` | Daily (M-F) | **Wholesale Prices** (Caged series), Egg Volumes, Sentiment Index |
| **2734** | Daily New York Shell Egg | `egg_prices` | Daily (M-F) | **Wholesale Prices** (NY Large/Extra Large/Medium) |
| **3888** | Daily National Breaking Stock | `egg_prices` | Daily (M-F) | **Wholesale Prices** (Breaking Stock, Undergrades) |
| **2848** | Weekly Combined Regional Shell Egg | `egg_prices` | Weekly | Regional Egg Prices |
| **2842** | Weekly National Egg Products | `egg_prices` | Weekly | (narratives only) |
| **1427** | National Weekly Shell Egg Inventory | `egg_inventory` | Weekly | Egg Inventory |
| **1665** | Weekly Shell Eggs Processed | `eggs_processed` | Weekly | Eggs Processed |
| **1624** | Weekly Poultry & Egg Cold Storage | `cold_storage` | Weekly | Cold Storage (MARS) |
| **3646** | Weekly National Chicken Report | `chicken_wholesale` | Weekly | Chicken Wholesale Prices |
| **3649** | Monthly National Chicken Report | `chicken_wholesale` | Monthly | Chicken Wholesale Prices |
| **2756** | Weekly Retail Chicken Feature Activity | `retail_prices` | Weekly | Retail Chicken Prices/Features |
| **2757** | Weekly Retail Egg Feature Activity | `retail_prices` | Weekly | Retail Egg Prices/Features |
| **3195** | Illinois Production Cost Report | `farm_input_prices` | Bi-weekly | **Input Cost Price Changes** (Anhydrous ammonia, Urea) |

### Wholesale Prices Chart (egg-dashboard)
The "Wholesale Prices" chart on the egg dashboard combines three MARS reports:
- **Slug 2843**: Caged Large (National, White, Graded Loose) → "Wholesale Price" line (5-day rolling avg of `wtd_avg_price`)
- **Slug 3888**: Breaking Stock and Undergrades → "Breaking Stock" and "Undergrades" lines (`avg_price`)
- **Slug 2734**: NY Shell Egg by class → "NY Large", "NY Extra Large", "NY Medium" lines (`avg_price`)

Built by `build_egg_index()` in `build_dashboard.py`.

---

## NASS (USDA National Agricultural Statistics Service)

| Series | Table | Frequency | Dashboard Chart(s) |
|--------|-------|-----------|-------------------|
| Layer Inventory (Table + Hatching) | `nass_data` | Monthly | NASS Layers |
| Egg Production (Total + Table) | `nass_data` | Monthly | Egg Production |
| Rate of Lay (All + Table) | `nass_data` | Monthly | Rate of Lay |
| Replacement Pullet Inventory | `nass_data` | Monthly | NASS Pullets |
| Broiler/Egg-Type Chicks Hatched | `nass_data` | Monthly | Hatchery |
| Placements (Broiler + Pullet) | `nass_data` | Weekly | Placements |
| Egg/Broiler Price Received | `nass_data` | Monthly | NASS Prices |
| Cold Storage (Chicken + Egg) | `nass_data` | Monthly | Cold Storage (NASS) |
| Shell Eggs Broken | `nass_data` | Monthly | Shell Broken |

---

## FRED (Federal Reserve Economic Data)

| Series ID | Description | Dashboard Chart(s) |
|-----------|-------------|-------------------|
| PMAIZMTUSDM | Global Corn Price | Feed Index (input) |
| PSMEAUSDM | Global Soybean Meal Price | Feed Index (input) |
| WPU0171 | PPI: Chicken Eggs | PPI chart |
| WPU0141 | PPI: Slaughter Chickens | PPI chart |
| APU0000708111 | Retail Egg Price (Grade A, Large) | FRED Retail Egg |
| GASDESW | US Diesel Price | FRED Diesel |
| WPU0652 | PPI: Fertilizer Materials | Input Cost Price Changes (fallback) |

### Input Cost Price Changes chart (egg-dashboard)
Built by `build_input_indices()` in `build_dashboard.py`. Fertilizer has two sources:
- **Anhydrous ammonia** and **Urea**: Illinois farm-gate `price_avg` ($/ton) from MARS slug 3195. MARS only returns price detail from the 2024-04-15 report onward.
- **Fertilizer (PPI)**: FRED `WPU0652`, monthly. The chart shows this line *instead of* ammonia/urea whenever the index date is before April 2024 (`input_indices.fertilizer.detail_start` in `data.json`).

---

## CME Feed Index

| Source | Table | Frequency | Dashboard Chart(s) |
|--------|-------|-----------|-------------------|
| Google Sheets (manual + CME delayed quotes) | `cme_feed_daily` | Daily | **Layer Feed Index** |

The Layer Feed Index chart reads from `cme_feed_daily` which contains an estimated delivered feed cost in $ per short ton, computed in `src/chartbook/layer_feed.py`:
- 67% corn, 22% soybean meal, 8% calcium, 3% other (Egg Industry Center ration)
- `(0.67 × corn + 0.22 × soybean meal + calcium + other) × 1.025 + milling + freight`
- Calcium and other are EIC's annual costs per ton of **finished feed** (2026: $5.25 and $16.80), so they are not multiplied by 8% and 3% again. Before December 16, 2026 the code did that, which understated ingredient cost by about $21/ton.
- EIC updates its assumptions each year. Add the new year to `EIC_ASSUMPTIONS`; until then the latest year carries forward. Dates before 2025 use the 2025 costs.
- Corn and soybean meal are nearby CME futures, not regional cash prices. Expect values near EIC's Midwest figure and below its 5-region average.
- Indexed to 100 on the first trading day of 2026 (January 2)
- Built by `build_feed_index()` in `build_dashboard.py`

---

## HPAI (USDA APHIS)

| Source | Table | Frequency | Dashboard Chart(s) |
|--------|-------|-----------|-------------------|
| "A Table by Confirmation Date.csv" (manual preferred) | `hpai_detections` | As updated | HPAI Summary, HPAI by State, HPAI Layers |
| Tableau direct endpoint (fallback) | `hpai_detections` | As updated | Same |

The manual CSV (UTF-16 crosstab from Tableau "Download Data" dialog) has exact flock counts. The Tableau direct endpoint returns rounded values (e.g., "0.1M"). Manual is always preferred.

---

## Sentiment Scoring

| Source | Table | Frequency | Dashboard Chart(s) |
|--------|-------|-----------|-------------------|
| Claude API scoring of slug 2843 narratives | `narrative_sentiment` | Manual | **Sentiment Index** |

Scoring uses `rubric.md` to score USDA Daily National Shell Egg Index commentary on 9 dimensions. Computed indices: NationalCoreIndex, FundamentalsCoreIndex.

**Important**: Sentiment scoring is NOT part of `--update`. It must be run separately.

---

## Other Sources

| Source | Table | Frequency | Dashboard Chart(s) |
|--------|-------|-----------|-------------------|
| AMS Cage-Free Report (PDF) | `cage_free_composition` | Monthly | Cage-Free Composition |
| ERS Trade Data | `ers_trade_totals`, `ers_trade_country` | Monthly | ERS Egg/Chicken Trade |
| Census trade API, HS 0407.11 (`CENSUS_API_KEY`) | `census_hatching_egg_exports` | Monthly, 2012 on | Egg Exports (hatching-egg switch) |
| Broiler Hatchability (seed CSV) | `broiler_hatchability` | Seed only | Broiler Hatchability |

**Hatching eggs in trade data**: ERS shell-egg *exports* add together table eggs (HS 0407.21), preserved eggs (0407.90) and fertilized hatching eggs (0407.11). ERS shell-egg *imports* leave hatching eggs out. The exports chart therefore subtracts the Census hatching-egg figure and shows it separately; the result matches the Egg Industry Center's "table eggs in the shell".

---

## Daily Update

`update_chartbook.sh` refreshes everything at 2:30 PM Pacific and publishes `docs/data.json`. See `deploy/README.md`.

---

## Common Operations

```bash
# Full incremental update (MARS + NASS + FRED + HPAI)
PYTHONPATH=src python3 -m chartbook.ingest --update

# MARS daily reports only (2843, 2734, 3888)
PYTHONPATH=src python3 -m chartbook.ingest --update --frequent-only

# Rebuild dashboard (after any data changes)
PYTHONPATH=src python3 -m chartbook.build_dashboard

# Check data freshness
PYTHONPATH=src python3 -m chartbook.ingest --status
```

## Troubleshooting

**Chart not showing updated data?**
1. Check if `--update` or `--backfill-*` was run to fetch new data into SQLite
2. Check if `build_dashboard` was run to regenerate `data.json` from SQLite
3. Both steps are required — ingestion fills the DB, build generates the JSON

**Sentiment index stale?**
Sentiment scoring is manual. Check for unscored narratives:
```sql
SELECT rn.report_date FROM report_narratives rn
LEFT JOIN narrative_sentiment ns ON rn.report_date = ns.report_date AND rn.slug_id = ns.slug_id
WHERE rn.slug_id = 2843 AND ns.report_date IS NULL ORDER BY rn.report_date;
```
