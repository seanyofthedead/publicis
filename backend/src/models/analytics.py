from pydantic import BaseModel


class AnalyticsOverview(BaseModel):
    ctr: float
    cpc: float
    roas: float
    conversions: float
    spend: float = 0.0
    pacing: float = 0.0
    reach: float = 0.0
    anomalies: list[str]
    correlations: list[str]
