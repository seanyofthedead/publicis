from src.embeddings.batch_processor import process_documents_for_embeddings


def test_embedding_batch() -> None:
    vectors = process_documents_for_embeddings(["sample text for embeddings"])
    assert len(vectors) > 0
