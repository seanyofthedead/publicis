from src.models.document import Citation, RetrievalResponse
from src.repositories.document_repository import DocumentRepository


class RetrievalService:
    def __init__(self, repository: DocumentRepository) -> None:
        self._repository = repository

    def search(self, query: str, top_k: int = 5) -> RetrievalResponse:
        docs = self._repository.search(query=query, top_k=top_k)
        citations = [
            Citation(
                id=d["id"],
                source_type=d["source_type"],
                title=d["title"],
                snippet=d["snippet"],
                metadata={"date": d["date"], "relevance_score": d["score"]},
            )
            for d in docs
        ]
        return RetrievalResponse(query=query, results=citations)
