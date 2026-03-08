# AI System

The AI layer combines retrieval-grounded reasoning with deterministic analytics outputs.

## RAG Pipeline

1. **Query understanding**
   - Intent classification: analytics question vs recommendation request vs summary request.
   - Entity extraction: campaign, metric, period, region.
2. **Retrieval**
   - Dense vector search over campaign and news corpora.
   - Optional keyword match for exact campaign identifiers.
3. **Reranking**
   - Relevance reranker ensures top-k evidence quality.
4. **Context assembly**
   - Context blocks include source metadata, dates, and confidence.
5. **Grounded generation**
   - Prompt templates instruct the model to cite evidence and avoid unsupported claims.

## LLM Chains

- `rag_chain.py`: grounded QA with inline citations.
- `recommendation_chain.py`: campaign optimization actions with impact rationale.
- `summary_chain.py`: executive brief synthesis for strategists.

## Prompting Strategy

- Keep prompts task-specific and stable.
- Include structured context sections:
  - `CampaignSignals`
  - `NewsSignals`
  - `RequestedOutputFormat`
- Require JSON-compatible shape for programmatic parsing.

## Citation Model

Each assistant response returns citation objects with source type, title, snippet, date, and relevance score. Frontend renders these in expandable evidence cards.

## Monitoring and Evaluation Hooks

- Prompt and response metadata can be logged for diagnostics.
- Retrieval quality evaluated with precision/recall metrics.
- LLM quality evaluated for groundedness, actionability, and clarity.
