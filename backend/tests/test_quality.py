import pytest

from app.quality import QUESTIONS, check_batch

NO_PROBLEMS = {q: False for q in QUESTIONS}


@pytest.mark.parametrize("problem, rule_id", [
    ("warning_sign", "R1"),
    ("mixed_types", "R2"),
    ("not_dry", "R3"),
    ("dirty", "R4"),
    ("bad_storage", "R5"),
])
def test_each_problem(problem, rule_id):
    assert check_batch({**NO_PROBLEMS, problem: True})["id"] == rule_id


def test_no_problems():
    assert check_batch(NO_PROBLEMS)["id"] == "R6"


def test_warning_sign_comes_first():
    assert check_batch({q: True for q in QUESTIONS})["id"] == "R1"


def test_missing_answer_is_not_guessed():
    with pytest.raises(ValueError):
        check_batch({"dirty": True})