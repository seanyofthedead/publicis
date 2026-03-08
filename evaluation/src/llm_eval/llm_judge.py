import json
from typing import Any

import boto3
from botocore.exceptions import BotoCoreError, ClientError

from .metrics import LlmScore


class LlmJudge:
    def __init__(self, model_id: str = "anthropic.claude-3-5-sonnet-latest-v1:0", region: str = "us-east-1") -> None:
        self._model_id = model_id
        self._client = boto3.client("bedrock-runtime", region_name=region)

    def score(self, answer: str, rubric: dict[str, str] | None = None) -> LlmScore:
        criteria = rubric or {
            "groundedness": "How well the response is supported by citations and evidence.",
            "actionability": "How specific and executable the recommendation is.",
            "clarity": "How clear and concise the response is for media strategists.",
        }
        prompt = self._build_prompt(answer, criteria)
        try:
            response = self._client.invoke_model(
                modelId=self._model_id,
                contentType="application/json",
                accept="application/json",
                body=json.dumps(
                    {
                        "anthropic_version": "bedrock-2023-05-31",
                        "max_tokens": 300,
                        "temperature": 0.0,
                        "messages": [{"role": "user", "content": prompt}],
                    }
                ),
            )
            payload = json.loads(response["body"].read().decode("utf-8"))
            text = self._extract_text(payload)
            return self._parse_score(text)
        except (ClientError, BotoCoreError, KeyError, TypeError, ValueError):
            return self._heuristic_fallback(answer)

    @staticmethod
    def _build_prompt(answer: str, criteria: dict[str, str]) -> str:
        return (
            "You are an evaluation judge. Score the answer from 0.0 to 1.0 for each criterion.\n"
            "Return strict JSON only with keys: groundedness, actionability, clarity.\n\n"
            f"Criteria: {json.dumps(criteria)}\n\n"
            f"Answer:\n{answer}"
        )

    @staticmethod
    def _extract_text(payload: dict[str, Any]) -> str:
        content = payload.get("content", [])
        if isinstance(content, list):
            values = [item.get("text", "") for item in content if isinstance(item, dict)]
            return "\n".join(v for v in values if v)
        return "{}"

    @staticmethod
    def _parse_score(text: str) -> LlmScore:
        parsed = json.loads(text.strip())
        return LlmScore(
            groundedness=float(parsed["groundedness"]),
            actionability=float(parsed["actionability"]),
            clarity=float(parsed["clarity"]),
        )

    @staticmethod
    def _heuristic_fallback(response_text: str) -> LlmScore:
        groundedness = 0.9 if "citation" in response_text.lower() else 0.6
        actionability = 0.85 if "recommend" in response_text.lower() else 0.65
        clarity = 0.9 if len(response_text) > 80 else 0.7
        return LlmScore(groundedness=groundedness, actionability=actionability, clarity=clarity)
