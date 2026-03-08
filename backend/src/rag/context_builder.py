def build_context(docs: list[dict[str, str | float]]) -> str:
    lines = []
    for doc in docs:
        lines.append(f"[{doc['id']}] {doc['title']}: {doc['snippet']}")
    return "\n".join(lines)
