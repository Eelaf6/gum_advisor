import csv
from datetime import date
from pathlib import Path

PRICES_FILE = Path(__file__).parent.parent / "data" / "prices.csv"
GUM_NAMES = {"hashab": "الهشاب", "talha": "الطلح"}
MARKET_NAMES = {"el_obeid": "الأبيض"}
OLD_AFTER_DAYS = 7


def load_prices() -> list[dict]:
    with PRICES_FILE.open(encoding="utf-8-sig", newline="") as file:
        rows = list(csv.DictReader(file))
    for row in rows:
        row["date"] = date.fromisoformat(row["date"])
        row["price_sdg"] = int(row["price_sdg"])
    return rows


def latest_price(prices: list[dict], gum_type: str, market: str) -> dict | None:
    """Return the newest price for this gum type and market, or None."""
    matches = [p for p in prices if p["gum_type"] == gum_type and p["market"] == market]
    return max(matches, key=lambda p: p["date"], default=None)


def price_reply(price: dict | None, today: date) -> str:
    if price is None:
        return "ما عندي سعر موثوق لهذا النوع في هذا السوق حاليًا."
    reply = (
        f"آخر سعر منشور لقنطار {GUM_NAMES[price['gum_type']]} في {MARKET_NAMES[price['market']]}: "
        f"{price['price_sdg']:,} جنيه\n"
        f"التاريخ: {price['date']}\n"
        f"المصدر: {price['source']}"
    )
    if (today - price["date"]).days > OLD_AFTER_DAYS:
        reply += "\nهذا السعر قديم، وقد يكون السعر اليوم مختلفًا. اسأل في السوق قبل البيع."
    return reply