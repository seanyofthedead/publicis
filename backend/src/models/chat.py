from pydantic import BaseModel

from src.models.document import Citation


class ChatRequest(BaseModel):
    query: str


class ChatResponse(BaseModel):
    message: str
    citations: list[Citation]
