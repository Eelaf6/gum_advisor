from datetime import date
from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel

from app.prices import latest_price, load_prices, price_reply
from app.quality import check_batch

app = FastAPI(title="Gum Arabic Advisor")

NOTICE = "نصيحة عامة لم يراجعها خبير بعد."


class BatchAnswers(BaseModel):
    warning_sign: bool
    mixed_types: bool
    not_dry: bool
    dirty: bool
    bad_storage: bool


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/quality-check")
def quality_check(answers: BatchAnswers):
    rule = check_batch(answers.model_dump())
    return {
        "rule_id": rule["id"],
        "recommend": rule["recommend"],
        "reply": rule["reply_ar"],
        "notice": NOTICE,
    }


@app.get("/api/prices/latest")
def get_latest_price(gum_type: Literal["hashab", "talha"]):
    price = latest_price(load_prices(), gum_type, "el_obeid")
    return {"price": price, "reply": price_reply(price, today=date.today())}