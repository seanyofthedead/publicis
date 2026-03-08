def embed_text(text: str) -> list[float]:
    # Placeholder deterministic embedding for local development.
    base = float(len(text) % 10)
    return [base / 10.0, 0.2, 0.3, 0.4]
