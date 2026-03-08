from src.llm.chains.rag_chain import run_rag_chain
from src.models.chat import ChatRequest, ChatResponse


class ChatService:
    def answer(self, payload: ChatRequest) -> ChatResponse:
        result = run_rag_chain(payload.query)
        return ChatResponse(message=result["message"], citations=result["citations"])
