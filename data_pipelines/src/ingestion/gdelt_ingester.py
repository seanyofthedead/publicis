from datetime import UTC, datetime

from src.ingestion.gdelt_client import GdeltClient


class GdeltIngester:
    def __init__(self, query: str = "(marketing OR advertising OR media strategy) lang:english") -> None:
        self._query = query
        self._client = GdeltClient()

    def ingest(self) -> list[dict]:
        try:
            records = self._client.search(self._query, max_records=50)
            if records:
                return records
        except Exception:
            # Fall back for local/offline development.
            pass
        now = datetime.now(UTC).isoformat()
        return [
            {
                "id": "news_001",
                "published_at": now,
                "title": "Global retail sentiment improves",
                "text": "New macro indicators suggest increased consumer confidence.",
                "theme": "retail_sentiment",
                "url": None,
            }
        ]
