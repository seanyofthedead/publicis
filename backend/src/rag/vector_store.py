def vector_search(query_vector: list[float], top_k: int) -> list[dict[str, str | float]]:
    _ = query_vector
    docs = [
        {
            "id": f"doc_{idx}",
            "source_type": "news_article" if idx % 2 else "campaign_data",
            "title": f"Evidence {idx}",
            "snippet": "Relevant retrieved context for campaign strategy.",
            "date": "2026-03-01",
            "score": round(1.0 - (idx * 0.05), 3),
        }
        for idx in range(top_k)
    ]
    return docs
