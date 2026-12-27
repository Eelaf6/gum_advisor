from datetime import date

import pytest
from fastapi.testclient import TestClient

from app import main
from app.price_chat import ASK_GUM_TYPE, answer_price_question, is_price_question

client = TestClient(main.app)
TODAY = date(2026, 12, 26)


@pytest.mark.parametrize("message", [
    "كم سعر الهشاب اليوم؟",
    "أسعار الصمغ",
    "بكم الهشاب؟",
    "السِّعر كم؟",
])
def test_price_questions_are_found(message):
    assert is_price_question(message)


@pytest.mark.parametrize("message", ["كيف أجفف الصمغ؟", "مرحبا بكم", "أهلا وسهلا بكم"])
def test_other_messages_are_not_price_questions(message):
    assert not is_price_question(message)


def test_reply_asks_for_gum_type_when_missing():
    assert answer_price_question("كم سعر الصمغ؟", TODAY) == ASK_GUM_TYPE


def test_both_gum_types_are_answered():
    reply = answer_price_question("سعر الهشاب والطلح", TODAY)
    assert "الهشاب" in reply
    assert "ما عندي سعر" in reply


def test_price_question_never_goes_to_gemini(monkeypatch):
    def should_not_run(message):
        raise AssertionError("Gemini was called for a price question")

    monkeypatch.setattr(main, "ask_gemini", should_not_run)
    response = client.post("/api/chat", json={"message": "كم سعر الهشاب اليوم؟"})
    assert response.status_code == 200
    assert response.json()["type"] == "price"
    assert "المصدر" in response.json()["reply"]