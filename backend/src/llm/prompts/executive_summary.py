def executive_summary_prompt(campaign_id: str, context: str) -> str:
    return (
        "Create executive summary for media strategist leadership briefing.\n"
        f"Campaign: {campaign_id}\n"
        f"Context:\n{context}\n"
    )
