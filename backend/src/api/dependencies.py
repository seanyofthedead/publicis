from src.repositories.analytics_repository import AnalyticsRepository
from src.repositories.campaign_repository import CampaignRepository
from src.repositories.document_repository import DocumentRepository
from src.services.analytics_service import AnalyticsService
from src.services.campaign_service import CampaignService
from src.services.chat_service import ChatService
from src.services.recommendation_service import RecommendationService
from src.services.retrieval_service import RetrievalService


def get_analytics_service() -> AnalyticsService:
    return AnalyticsService(repository=AnalyticsRepository())


def get_campaign_service() -> CampaignService:
    return CampaignService(repository=CampaignRepository())


def get_chat_service() -> ChatService:
    return ChatService()


def get_retrieval_service() -> RetrievalService:
    return RetrievalService(repository=DocumentRepository())


def get_recommendation_service() -> RecommendationService:
    return RecommendationService()
