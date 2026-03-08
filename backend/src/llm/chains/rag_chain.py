from src.llm.client import LlmClient
from src.llm.prompts.qa import qa_prompt
from src.rag.context_builder import build_context
from src.rag.reranker import rerank_documents
from src.rag.retriever import retrieve_documents


def run_rag_chain(query: str) -> dict[str, object]:
    docs = retrieve_documents(query=query, top_k=8)
    top_docs = rerank_documents(docs, top_k=5)
    context = build_context(top_docs)
    prompt = qa_prompt(query, context)
    message = LlmClient().complete(prompt)
    citations = [
        {
            "id": d["id"],
            "source_type": d["source_type"],
            "title": d["title"],
            "snippet": d["snippet"],
            "metadata": {"date": d["date"], "relevance_score": d["score"]},
        }
        for d in top_docs
    ]
    return {"message": message, "citations": citations}
