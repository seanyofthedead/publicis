from pydantic import BaseModel


class Recommendation(BaseModel):
    id: str | None = None
    title: str
    action: str
    expected_impact: str
    priority: str | None = None
    evidence: list[str] | None = None


class RecommendationRequest(BaseModel):
    campaign_id: str


class RecommendationResponse(BaseModel):
    campaign_id: str
    recommendations: list[Recommendation]


class ExecutiveSummaryResponse(BaseModel):
    campaign_id: str
    summary: str
