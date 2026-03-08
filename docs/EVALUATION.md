# Evaluation

Evaluation is separated from runtime services so quality gates can run in CI/CD.

## Objectives

- Prevent regressions in retrieval relevance.
- Validate that LLM outputs are grounded and actionable.
- Track quality trends across prompt/model changes.

## Retrieval Evaluation

- Metrics:
  - Precision@k
  - Recall@k
  - Optional ranking diagnostics (MRR/NDCG)
- Inputs:
  - `evaluation/datasets/retrieval_test.json`
- Code:
  - `evaluation/src/retrieval_eval`

## LLM Evaluation

- Rubric dimensions:
  - Groundedness (supported by citations)
  - Actionability (contains concrete optimization actions)
  - Clarity (executive-readability)
- Inputs:
  - `evaluation/datasets/golden_qa.json`
- Code:
  - `evaluation/src/llm_eval`

## Suggested CI Gate

- Fail build if:
  - Retrieval P@5 drops below threshold.
  - Overall LLM score drops below threshold.
  - Response format validation fails.
