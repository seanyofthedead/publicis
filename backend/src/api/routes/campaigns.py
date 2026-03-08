from fastapi import APIRouter, Depends

from src.api.dependencies import get_campaign_service
from src.models.campaign import Campaign
from src.services.campaign_service import CampaignService

router = APIRouter(prefix="/campaigns", tags=["campaigns"])


@router.get("", response_model=list[Campaign])
def list_campaigns(service: CampaignService = Depends(get_campaign_service)) -> list[Campaign]:
    return service.list_campaigns()
