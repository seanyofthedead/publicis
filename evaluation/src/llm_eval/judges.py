from .metrics import LlmScore
from .llm_judge import LlmJudge


def score_response(response_text: str) -> LlmScore:
    return LlmJudge().score(response_text)
