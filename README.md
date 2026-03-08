# AI Media Strategy Copilot

Production-ready AI system for media strategy optimization using campaign performance data, global news signals, RAG retrieval, and LLM reasoning.

## What It Does

- Ingests marketing performance datasets (Kaggle) and global media/news signals (GDELT)
- Analyzes campaign KPIs (CTR, CPC, conversions, spend, ROAS, pacing, reach)
- Correlates campaign trends with news/media events
- Answers natural language questions with grounded citations
- Generates optimization recommendations and executive summaries

## Repository Areas

- `backend/`: FastAPI APIs, analytics engine, RAG and LLM orchestration
- `data_pipelines/`: ingestion, normalization, embeddings, scheduled jobs
- `frontend/`: React + TypeScript app for dashboard and AI assistant
- `evaluation/`: LLM and retrieval evaluation harness
- `infrastructure/`: Terraform modules for AWS deployment
- `docs/`: architecture, deployment, frontend and AI system documentation

## Quick Start

1. Backend
   - `cd backend`
   - `python -m venv .venv && .venv\Scripts\activate`
   - `pip install -e .`
   - `uvicorn src.main:app --reload`
2. Frontend
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## AWS Target Architecture

- Storage: S3, DynamoDB, OpenSearch Serverless
- Compute: Lambda + Step Functions
- API: API Gateway + Lambda (or containerized FastAPI path)
- GenAI: Bedrock (Claude + Titan Embeddings)
- Monitoring: CloudWatch
- Frontend hosting: Amplify
