from .metrics import precision_at_k, recall_at_k


def evaluate_retrieval(relevant: set[str], retrieved: list[str]) -> dict[str, float]:
    return {
        "p_at_3": precision_at_k(relevant, retrieved, 3),
        "p_at_5": precision_at_k(relevant, retrieved, 5),
        "r_at_5": recall_at_k(relevant, retrieved, 5),
    }
