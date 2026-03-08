from src.rag.embeddings import embed_text
from src.rag.vector_store import vector_search


def retrieve_documents(query: str, top_k: int = 5) -> list[dict[str, str | float]]:
    query_vector = embed_text(query)
    return vector_search(query_vector, top_k=top_k)
