from datetime import UTC, datetime

import requests


class GdeltClient:
    BASE_URL = "https://api.gdeltproject.org/api/v2/doc/doc"

    def search(
        self,
        query: str,
        max_records: int = 50,
        mode: str = "ArtList",
        format_type: str = "json",
    ) -> list[dict]:
        params = {
            "query": query,
            "mode": mode,
            "maxrecords": str(max_records),
            "format": format_type,
        }
        response = requests.get(self.BASE_URL, params=params, timeout=20)
        response.raise_for_status()
        payload = response.json()
        articles = payload.get("articles", [])
        now = datetime.now(UTC).isoformat()
        return [
            {
                "id": item.get("url", f"gdelt_{idx}"),
                "published_at": item.get("seendate", now),
                "title": item.get("title", ""),
                "text": item.get("title", ""),
                "theme": item.get("theme", "general"),
                "url": item.get("url"),
            }
            for idx, item in enumerate(articles)
        ]
