# Architecture

AI Media Strategy Copilot is a modular, production-oriented system with clear boundaries between data engineering, AI services, API delivery, and UI delivery.

## Runtime Domains

1. **Data pipelines (`data_pipelines/`)**
   - Scheduled ingestion from Kaggle and GDELT.
   - Data normalization and derived KPI generation.
   - Document chunking and embedding generation.
2. **Backend APIs (`backend/`)**
   - Campaign and analytics APIs.
   - Retrieval and LLM orchestration APIs.
   - Recommendation and executive summary generation.
3. **Frontend (`frontend/`)**
   - React + TypeScript single-page app.
   - Dashboard, assistant, insights, and reports pages.
   - Hosted independently via Amplify.

## High-Level Data Flow

```mermaid
flowchart LR
    Kaggle[Kaggle Datasets] --> Ingest[Ingestion Lambdas]
    GDELT[GDELT News API] --> Ingest
    Ingest --> Normalize[Normalization + Validation]
    Normalize --> S3Processed[S3 Processed Data]
    S3Processed --> Embeddings[Chunking + Embeddings]
    Embeddings --> VectorStore[OpenSearch Vector Index]
    S3Processed --> Analytics[Analytics Engine]
    VectorStore --> RAG[RAG Retrieval]
    Analytics --> LLM[Recommendation + Summary Chains]
    RAG --> LLM
    LLM --> API[FastAPI Endpoints]
    API --> ReactUI[React Frontend]
```

## Ownership and Boundaries

- `backend/src/services` owns orchestration and business workflows.
- `backend/src/repositories` owns data access contracts.
- `backend/src/rag` owns retrieval mechanics only.
- `backend/src/llm` owns prompting/chains/output parsing only.
- `frontend/src/services` owns API integration and transport.
- `frontend/src/pages` owns route-level UX; shared UI stays in `frontend/src/components`.

## Operational Characteristics

- Pipelines run asynchronously via EventBridge and Lambda handlers.
- APIs are stateless and horizontally scalable.
- Frontend and backend deploy independently.
- Evaluation framework provides deterministic quality checks before release.
