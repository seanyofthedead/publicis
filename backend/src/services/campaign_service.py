from src.models.campaign import Campaign
from src.repositories.campaign_repository import CampaignRepository


class CampaignService:
    def __init__(self, repository: CampaignRepository) -> None:
        self._repository = repository

    def list_campaigns(self) -> list[Campaign]:
        return self._repository.list()
