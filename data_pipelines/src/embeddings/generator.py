import json
from hashlib import sha256

import boto3
from botocore.exceptions import BotoCoreError, ClientError

from src.config.settings import PipelineSettings

_settings = PipelineSettings()


def generate_embeddings(chunks: list[str]) -> list[list[float]]:
    """
    Generate embeddings via Bedrock Titan.

    Falls back to deterministic local vectors when Bedrock is unavailable.
    """
    client = boto3.client("bedrock-runtime", region_name=_settings.aws_region)
    vectors: list[list[float]] = []
    for chunk in chunks:
        try:
            response = client.invoke_model(
                modelId=_settings.embedding_model_id,
                contentType="application/json",
                accept="application/json",
                body=json.dumps({"inputText": chunk}),
            )
            payload = json.loads(response["body"].read().decode("utf-8"))
            vector = payload.get("embedding")
            if isinstance(vector, list) and vector:
                vectors.append([float(value) for value in vector])
                continue
        except (ClientError, BotoCoreError, KeyError, TypeError, ValueError):
            pass
        vectors.append(_fallback_vector(chunk))
    return vectors


def _fallback_vector(text: str, dimension: int = 1536) -> list[float]:
    digest = sha256(text.encode("utf-8")).digest()
    seed = [byte / 255.0 for byte in digest]
    repeats = (dimension // len(seed)) + 1
    return (seed * repeats)[:dimension]
