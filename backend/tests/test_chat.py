from fastapi.testclient import TestClient

from app import main

client = TestClient(main.app)


def test_chat_returns_reply_and_notice(monkeypatch):
    # A pretend Gemini, so tests are free and work without a key
    monkeypatch.setattr(main, "ask_gemini", lambda message: f"رد على: {message}")
    response = client.post("/api/chat", json={"message": "كيف أجفف الصمغ؟"})
    assert response.status_code == 200
    assert response.json()["reply"] == "رد على: كيف أجفف الصمغ؟"
    assert response.json()["notice"] == main.NOTICE


def test_chat_failure_gives_friendly_message(monkeypatch):
    def broken(message):
        raise RuntimeError("no internet")

    monkeypatch.setattr(main, "ask_gemini", broken)
    response = client.post("/api/chat", json={"message": "مرحبا"})
    assert response.status_code == 503
    assert "حاول مرة أخرى" in response.json()["detail"]


def test_empty_message_is_rejected():
    assert client.post("/api/chat", json={"message": ""}).status_code == 422