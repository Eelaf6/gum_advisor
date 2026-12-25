from pathlib import Path

import yaml

RULES_FILE = Path(__file__).parent.parent / "data" / "quality_rules.yaml"
RULES = yaml.safe_load(RULES_FILE.read_text(encoding="utf-8"))
QUESTIONS = ["warning_sign", "mixed_types", "not_dry", "dirty", "bad_storage"]


def check_batch(answers: dict) -> dict:
    """Return the first rule that matches the producer's answers."""
    missing = [q for q in QUESTIONS if answers.get(q) is None]
    if missing:
        raise ValueError(f"Missing answers: {missing}")
    for rule in RULES:
        if all(answers[key] == value for key, value in rule["if"].items()):
            return rule