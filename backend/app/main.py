import logging
from datetime import date
from typing import Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from app.llm import ask_gemini
from app.price_chat import answer_price_question, is_price_question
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


class ChatMessage(BaseModel):
    message: str = Field(min_length=1, max_length=1000)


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


@app.post("/api/chat")
def chat(body: ChatMessage):
    if is_price_question(body.message):
        reply = answer_price_question(body.message, today=date.today())
        return {"type": "price", "reply": reply, "notice": None}
    try:
        reply = ask_gemini(body.message)
    except Exception:
        logging.exception("Gemini request failed")
        raise HTTPException(503, "المساعد غير متاح الآن. حاول مرة أخرى بعد قليل.")
    return {"type": "advice", "reply": reply, "notice": NOTICE}