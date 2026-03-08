from typing import Literal

from pydantic import BaseModel


class Citation(BaseModel):
    id: str
    source_type: Literal["campaign_data", "news_article", "analytics"]
    title: str
    snippet: str
    url: str | None = None
    metadata: dict[str, str | float]


class RetrievalRequest(BaseModel):
    query: str
    top_k: int = 5


class RetrievalResponse(BaseModel):
    query: str
    results: list[Citation]
