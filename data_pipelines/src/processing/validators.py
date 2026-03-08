def validate_campaign_row(row: dict) -> bool:
    required = {"campaign_id", "ctr", "cpc", "conversions", "spend", "roas", "date"}
    return required.issubset(set(row.keys()))
