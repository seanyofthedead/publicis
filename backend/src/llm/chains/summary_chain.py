from src.llm.client import LlmClient
from src.llm.prompts.executive_summary import executive_summary_prompt
from src.rag.context_builder import build_context
from src.rag.reranker import rerank_documents
from src.rag.retriever import retrieve_documents


def run_summary_chain(campaign_id: str) -> dict[str, str]:
    docs = retrieve_documents(f"Executive summary context for {campaign_id}", top_k=8)
    top_docs = rerank_documents(docs, top_k=5)
    context = build_context(top_docs)
    prompt = executive_summary_prompt(campaign_id, context)
    summary = LlmClient().complete(prompt)
    return {"summary": summary}
