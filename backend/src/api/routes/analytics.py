from fastapi import APIRouter, Depends

from src.api.dependencies import get_analytics_service
from src.models.analytics import AnalyticsOverview
from src.services.analytics_service import AnalyticsService

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/overview", response_model=AnalyticsOverview)
def overview(service: AnalyticsService = Depends(get_analytics_service)) -> AnalyticsOverview:
    return service.get_overview()
