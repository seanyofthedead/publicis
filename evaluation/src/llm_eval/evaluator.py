from .judges import score_response


def evaluate_answer(answer: str) -> dict[str, float]:
    score = score_response(answer)
    return {
        "groundedness": score.groundedness,
        "actionability": score.actionability,
        "clarity": score.clarity,
        "overall": score.overall,
    }
