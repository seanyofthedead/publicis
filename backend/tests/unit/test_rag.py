from src.rag.retriever import retrieve_documents


def test_retrieve_documents() -> None:
    docs = retrieve_documents("What impacted campaign performance?", 3)
    assert len(docs) == 3
