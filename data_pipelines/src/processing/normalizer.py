def normalize_campaign_rows(rows: list[dict]) -> list[dict]:
    normalized = []
    for row in rows:
        normalized.append(
            {
                "campaign_id": row["campaign_id"],
                "ctr": float(row["ctr"]),
                "cpc": float(row["cpc"]),
                "conversions": int(row["conversions"]),
                "spend": float(row["spend"]),
                "roas": float(row["roas"]),
                "date": row["date"],
            }
        )
    return normalized
