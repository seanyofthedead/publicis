import json
from pathlib import Path


class VectorStoreClient:
    def upsert(self, index: str, vectors: list[list[float]], metadata: list[dict]) -> None:
        # Placeholder persistence for local development. In production this should
        # target OpenSearch/Pinecone and include ids, namespaces, and retries.
        output = Path(".cache")
        output.mkdir(exist_ok=True)
        payload = {"index": index, "vectors": vectors, "metadata": metadata}
        (output / "vector_upsert.json").write_text(json.dumps(payload), encoding="utf-8")
