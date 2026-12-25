from fastapi import FastAPI

app = FastAPI(title="Gum Arabic Advisor")


@app.get("/api/health")
def health():
    return {"status": "ok"}