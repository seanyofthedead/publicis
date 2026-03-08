from src.embeddings.generator import generate_embeddings
from src.processing.chunker import chunk_text


def process_documents_for_embeddings(documents: list[str]) -> list[list[float]]:
    all_vectors: list[list[float]] = []
    for doc in documents:
        chunks = chunk_text(doc)
        all_vectors.extend(generate_embeddings(chunks))
    return all_vectors
