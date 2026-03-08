def campaign_analysis_prompt(query: str, context: str) -> str:
    return (
        "Analyze campaign performance and explain key metric drivers.\n"
        f"Question: {query}\n"
        f"Context:\n{context}\n"
    )
