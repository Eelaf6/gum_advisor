import re
from datetime import date

from app.prices import latest_price, load_prices, price_reply

PRICE_WORDS = ["سعر", "اسعار", "بكم", "ثمن"]
GUM_WORDS = {"hashab": "هشاب", "talha": "طلح"}
WELCOME_WORDS = r"(مرحبا|اهلا|وسهلا) بكم"

ASK_GUM_TYPE = "تقصد سعر الهشاب ولا الطلح؟ اكتب مثلًا: سعر الهشاب"


def simplify(text: str) -> str:
    """Make different spellings the same, for example أسعار and اسعار."""
    text = re.sub("[\u064b-\u0652\u0640]", "", text)
    return re.sub("[أإآ]", "ا", text)


def is_price_question(message: str) -> bool:
    text = re.sub(WELCOME_WORDS, "", simplify(message))
    return any(word in text for word in PRICE_WORDS)


def answer_price_question(message: str, today: date) -> str:
    text = simplify(message)
    gum_types = [gum for gum, word in GUM_WORDS.items() if word in text]
    if not gum_types:
        return ASK_GUM_TYPE
    prices = load_prices()
    replies = [price_reply(latest_price(prices, gum, "el_obeid"), today) for gum in gum_types]
    return "\n\n".join(replies)