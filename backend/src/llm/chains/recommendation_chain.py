from src.llm.client import LlmClient
from src.llm.output_parsers import parse_recommendations
from src.llm.prompts.recommendations import recommendation_prompt
from src.rag.context_builder import build_context
from src.rag.reranker import rerank_documents
from src.rag.retriever import retrieve_documents


def run_recommendation_chain(campaign_id: str):
    docs = retrieve_documents(f"Optimization opportunities for {campaign_id}", top_k=10)
    top_docs = rerank_documents(docs, top_k=6)
    context = build_context(top_docs)
    prompt = recommendation_prompt(campaign_id, context)
    llm_text = LlmClient().complete(prompt)
    return parse_recommendations(llm_text)
