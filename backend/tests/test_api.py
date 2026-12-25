from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

NO_PROBLEMS = {
    "warning_sign": False,
    "mixed_types": False,
    "not_dry": False,
    "dirty": False,
    "bad_storage": False,
}


def test_sticky_gum_gets_drying_advice():
    response = client.post("/api/quality-check", json={**NO_PROBLEMS, "not_dry": True})
    assert response.status_code == 200
    body = response.json()
    assert body["recommend"] == "dry_longer"
    assert body["reply"]
    assert body["notice"]


def test_missing_answers_are_rejected():
    response = client.post("/api/quality-check", json={"dirty": True})
    assert response.status_code == 422