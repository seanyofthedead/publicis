# API Reference

Base URL: `/api/v1`

## Health

- `GET /health`
  - Returns `{ "status": "ok" }`.

## Campaigns

- `GET /campaigns`
  - Returns campaign list with core KPI fields.

## Analytics

- `GET /analytics/overview`
  - Returns aggregate KPI snapshot:
    - `ctr`
    - `cpc`
    - `roas`
    - `conversions`
    - `spend`
    - `pacing`
    - `reach`

## Retrieval

- `POST /retrieval/search`
  - Body:
    ```json
    { "query": "What media events affected campaign X?", "top_k": 5 }
    ```
  - Returns retrieval candidates with source metadata.

## Chat / QA

- `POST /chat/query`
  - Body:
    ```json
    { "query": "Why did ROAS decline last week?" }
    ```
  - Returns:
    - `message`
    - `citations[]`

## Recommendations

- `POST /recommendations/generate`
  - Body:
    ```json
    { "campaign_id": "cmp_001" }
    ```
  - Returns prioritized recommendations and expected impact fields.

OpenAPI schema: `/openapi.json`.
