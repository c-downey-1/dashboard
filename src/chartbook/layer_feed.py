"""
layer_feed.py — Estimated delivered cost of layer feed, in $ per short ton.

Follows the Egg Industry Center (EIC, Iowa State) "U.S. feed cost by region"
method: corn and soybean meal at market prices, plus EIC's annual cost
assumptions for everything else.

EIC quotes calcium and other ingredients in dollars per ton of FINISHED FEED,
so the 8% and 3% inclusion rates are already in those figures. Do not multiply
them by the inclusion rate again. (2026 check: 8% of $65.5/ton limestone = $5.24;
3% of $560/ton other ingredients = $16.80.)
"""

RATION = {"corn": 0.67, "soymeal": 0.22, "calcium": 0.08, "other": 0.03}

# $ per ton of finished feed, except markup (share of ingredient value).
# Add a year when EIC publishes it, normally in the January or February report.
# Years before the first entry use the first; years after the last use the last.
EIC_ASSUMPTIONS = {
    2025: {"calcium": 5.10, "other": 16.35, "milling": 6.97, "markup": 0.025, "transport": 3.31},
    2026: {"calcium": 5.25, "other": 16.80, "milling": 7.16, "markup": 0.025, "transport": 3.30},
}


def assumptions_for(trade_date):
    """Return the EIC cost assumptions that apply to an ISO trade date."""
    year = int(trade_date[:4])
    eligible = [y for y in EIC_ASSUMPTIONS if y <= year]
    return EIC_ASSUMPTIONS[max(eligible) if eligible else min(EIC_ASSUMPTIONS)]


def delivered_cost(trade_date, corn_per_ton, soymeal_per_ton):
    """Delivered layer feed cost in $ per short ton of finished feed."""
    a = assumptions_for(trade_date)
    ingredients = (
        RATION["corn"] * corn_per_ton
        + RATION["soymeal"] * soymeal_per_ton
        + a["calcium"]
        + a["other"]
    )
    return ingredients * (1 + a["markup"]) + a["milling"] + a["transport"]


def build_rows(prices, source_type, source_note):
    """Build cme_feed_daily rows from {trade_date: (corn_per_ton, soymeal_per_ton)}."""
    if not prices:
        return []
    cost = {d: delivered_cost(d, corn, soy) for d, (corn, soy) in prices.items()}
    dates = sorted(cost)
    base = cost["2024-01-02" if "2024-01-02" in cost else dates[0]]
    return [
        {
            "trade_date": d,
            "corn_per_ton": prices[d][0],
            "soymeal_per_ton": prices[d][1],
            "calcium_per_ton": assumptions_for(d)["calcium"],
            "other_per_ton": assumptions_for(d)["other"],
            "ration_cost": cost[d],
            "layer_feed_index": cost[d] / base * 100.0,
            "source_type": source_type,
            "source_note": source_note,
        }
        for d in dates
    ]
