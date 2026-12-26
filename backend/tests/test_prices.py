from datetime import date

from fastapi.testclient import TestClient

from app.main import app
from app.prices import latest_price, load_prices, price_reply

# Made-up numbers, used only for testing
OLDER = {"date": date(2026, 1, 1), "market": "el_obeid", "gum_type": "hashab",
         "price_sdg": 100, "source": "test", "url": ""}
NEWER = {**OLDER, "date": date(2026, 1, 10), "price_sdg": 200}


def test_newest_price_is_chosen():
    assert latest_price([NEWER, OLDER], "hashab", "el_obeid") == NEWER


def test_recent_price_has_no_warning():
    reply = price_reply(NEWER, today=date(2026, 1, 12))
    assert "200" in reply and "2026-01-10" in reply
    assert "قديم" not in reply


def test_old_price_has_warning():
    assert "قديم" in price_reply(NEWER, today=date(2026, 3, 1))


def test_no_price_is_not_guessed():
    assert latest_price([NEWER], "talha", "el_obeid") is None
    assert "ما عندي سعر" in price_reply(None, today=date(2026, 1, 12))


def test_every_real_price_has_a_source():
    for price in load_prices():
        assert price["price_sdg"] > 0
        assert price["source"]
        assert price["url"].startswith("http")
        assert price["date"] <= date.today()


def test_price_api():
    response = TestClient(app).get("/api/prices/latest", params={"gum_type": "hashab"})
    assert response.status_code == 200
    assert response.json()["price"]["gum_type"] == "hashab"
