from src.rag.embeddings import embed_text
from src.rag.reranker import rerank_documents
from src.rag.vector_store import vector_search


class DocumentRepository:
    def search(self, query: str, top_k: int) -> list[dict[str, str | float]]:
        query_vector = embed_text(query)
        docs = vector_search(query_vector, top_k=top_k)
        return rerank_documents(docs, top_k=top_k)
