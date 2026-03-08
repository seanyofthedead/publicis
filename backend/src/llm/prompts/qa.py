def qa_prompt(query: str, context: str) -> str:
    return f"Answer the question using evidence only.\nQ: {query}\nContext:\n{context}\n"
