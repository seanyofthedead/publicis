def detect_anomalies(kpis: dict[str, float]) -> list[str]:
    anomalies: list[str] = []
    if kpis["roas"] < 2.0:
        anomalies.append("ROAS below threshold")
    if kpis["cpc"] > 2.5:
        anomalies.append("CPC spike detected")
    return anomalies
