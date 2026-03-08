# Data Pipelines

This document defines how marketing campaign data and global news data become analytics-ready datasets and retrieval-ready corpora.

## Sources

- **Kaggle**: campaign performance records (`ctr`, `cpc`, `conversions`, `spend`, `roas`, pacing-related fields).
- **GDELT**: global news articles and event signals used to explain campaign performance shifts.

## Pipeline Stages

1. **Ingestion**
   - `kaggle_ingester.py`: pulls campaign datasets and stores raw files in S3.
   - `gdelt_ingester.py`: pulls topical article windows (hourly) and stores raw JSON.
2. **Normalization**
   - `normalizer.py`: aligns schema and canonical metric names.
   - `validators.py`: enforces required columns and type safety.
3. **Derived Analytics Dataset**
   - Computes KPI derivatives (efficiency score, budget utilization, trend deltas).
   - Writes partitioned outputs to processed S3 prefixes.
4. **Text Processing and Embeddings**
   - `chunker.py`: fixed-size chunking with overlap for long news and narrative fields.
   - `embeddings/generator.py`: generates dense vectors for retrieval.
5. **Storage and Indexing**
   - Structured outputs in S3 and DynamoDB metadata table.
   - Dense vectors upserted into vector index for RAG.

## Orchestration

- EventBridge schedules trigger Lambda entrypoints in `data_pipelines/lambdas`.
- Optional Step Functions coordinates multi-step batch runs (ingest -> process -> embed).

## Storage Layout Convention

- `s3://.../raw/kaggle/{dataset}/{yyyy-mm-dd}/`
- `s3://.../raw/gdelt/{yyyy-mm-dd}/{hh}/`
- `s3://.../processed/campaigns/{yyyy-mm-dd}/`
- `s3://.../processed/news/{yyyy-mm-dd}/`

## Consumption Paths

- Backend analytics endpoints read processed campaign data + derived features.
- RAG retrieval endpoints read vector index + source metadata.
- Correlation engine joins campaign metrics with news signals to produce insight entities.
