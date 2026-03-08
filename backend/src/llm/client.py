import json
import logging
from typing import Any

import boto3
from botocore.exceptions import BotoCoreError, ClientError

from src.config.settings import settings

logger = logging.getLogger(__name__)


class LlmClient:
    def __init__(self) -> None:
        self._client = boto3.client("bedrock-runtime", region_name=settings.aws_region)

    def complete(self, prompt: str) -> str:
        """
        Generate a completion using Bedrock.

        Falls back to a deterministic local response when AWS credentials
        or model access are unavailable in local development.
        """
        try:
            response = self._client.invoke_model(
                modelId=settings.bedrock_model_id,
                contentType="application/json",
                accept="application/json",
                body=json.dumps(self._request_payload(prompt)),
            )
            body = response["body"].read().decode("utf-8")
            parsed = json.loads(body)
            return self._extract_text(parsed)
        except (ClientError, BotoCoreError, KeyError, ValueError, TypeError) as exc:
            logger.warning("Bedrock invocation failed, using fallback response: %s", exc)
            return f"LLM_FALLBACK_RESPONSE: {prompt[:300]}"

    @staticmethod
    def _request_payload(prompt: str) -> dict[str, Any]:
        # Claude Messages API-compatible payload
        return {
            "anthropic_version": "bedrock-2023-05-31",
            "max_tokens": 700,
            "temperature": 0.2,
            "messages": [{"role": "user", "content": prompt}],
        }

    @staticmethod
    def _extract_text(payload: dict[str, Any]) -> str:
        # Anthropic response shape: {"content":[{"type":"text","text":"..."}], ...}
        content = payload.get("content", [])
        if isinstance(content, list):
            text_parts = [item.get("text", "") for item in content if isinstance(item, dict)]
            combined = "\n".join(part for part in text_parts if part).strip()
            if combined:
                return combined
        return json.dumps(payload)[:1000]
