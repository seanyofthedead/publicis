from src.llm.chains.recommendation_chain import run_recommendation_chain
from src.llm.chains.summary_chain import run_summary_chain
from src.models.recommendation import (
    ExecutiveSummaryResponse,
    RecommendationRequest,
    RecommendationResponse,
)


class RecommendationService:
    def generate(self, payload: RecommendationRequest) -> RecommendationResponse:
        items = run_recommendation_chain(payload.campaign_id)
        return RecommendationResponse(campaign_id=payload.campaign_id, recommendations=items)

    def generate_summary(self, campaign_id: str) -> ExecutiveSummaryResponse:
        result = run_summary_chain(campaign_id)
        return ExecutiveSummaryResponse(campaign_id=campaign_id, summary=result["summary"])
