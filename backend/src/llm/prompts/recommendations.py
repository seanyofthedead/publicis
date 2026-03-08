def recommendation_prompt(campaign_id: str, context: str) -> str:
    return (
        "Generate prioritized media optimization recommendations.\n"
        f"Campaign: {campaign_id}\n"
        f"Evidence:\n{context}\n"
    )
