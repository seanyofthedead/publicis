from src.config.settings import PipelineSettings
from src.embeddings.batch_processor import process_documents_for_embeddings
from src.storage.vector_store_client import VectorStoreClient

settings = PipelineSettings()


def run_embedding_job(documents: list[str]) -> int:
    vectors = process_documents_for_embeddings(documents)
    metadata = [{"source": "gdelt", "index": settings.vector_index} for _ in vectors]
    VectorStoreClient().upsert(settings.vector_index, vectors, metadata)
    return len(vectors)
