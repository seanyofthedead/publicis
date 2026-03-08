from fastapi import APIRouter, Depends

from src.api.dependencies import get_chat_service
from src.models.chat import ChatRequest, ChatResponse
from src.services.chat_service import ChatService

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("/query", response_model=ChatResponse)
def query(payload: ChatRequest, service: ChatService = Depends(get_chat_service)) -> ChatResponse:
    return service.answer(payload)
