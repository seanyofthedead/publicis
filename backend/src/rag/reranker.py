def rerank_documents(
    docs: list[dict[str, str | float]], top_k: int = 5
) -> list[dict[str, str | float]]:
    ranked = sorted(docs, key=lambda d: float(d["score"]), reverse=True)
    return ranked[:top_k]
