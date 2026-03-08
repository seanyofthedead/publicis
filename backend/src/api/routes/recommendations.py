from fastapi import APIRouter, Depends

from src.api.dependencies import get_recommendation_service
from src.models.recommendation import (
    ExecutiveSummaryResponse,
    RecommendationRequest,
    RecommendationResponse,
)
from src.services.recommendation_service import RecommendationService

router = APIRouter(prefix="/recommendations", tags=["recommendations"])


@router.post("/generate", response_model=RecommendationResponse)
def generate(
    payload: RecommendationRequest,
    service: RecommendationService = Depends(get_recommendation_service),
) -> RecommendationResponse:
    return service.generate(payload)


@router.get("/summary/{campaign_id}", response_model=ExecutiveSummaryResponse)
def summary(
    campaign_id: str,
    service: RecommendationService = Depends(get_recommendation_service),
) -> ExecutiveSummaryResponse:
    return service.generate_summary(campaign_id)
