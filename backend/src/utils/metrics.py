def record_latency(metric_name: str, value_ms: float) -> dict[str, float | str]:
    return {"metric": metric_name, "value_ms": value_ms}
