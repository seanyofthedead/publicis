from fastapi import APIRouter, Depends

from src.api.dependencies import get_retrieval_service
from src.models.document import RetrievalRequest, RetrievalResponse
from src.services.retrieval_service import RetrievalService

router = APIRouter(prefix="/retrieval", tags=["retrieval"])


@router.post("/search", response_model=RetrievalResponse)
def search(
    payload: RetrievalRequest, service: RetrievalService = Depends(get_retrieval_service)
) -> RetrievalResponse:
    return service.search(payload.query, payload.top_k)
