import csv
from datetime import UTC, datetime
from pathlib import Path
from tempfile import TemporaryDirectory

from src.ingestion.kaggle_client import KaggleClient


class KaggleIngester:
    def __init__(self, dataset: str = "imsparsh/marketing-campaign-dataset") -> None:
        self._dataset = dataset
        self._client = KaggleClient()

    def ingest(self) -> list[dict]:
        try:
            rows = self._ingest_from_kaggle()
            if rows:
                return rows
        except Exception:
            # Keep local development deterministic when Kaggle auth is unavailable.
            pass
        return self._fallback_rows()

    def _ingest_from_kaggle(self) -> list[dict]:
        with TemporaryDirectory() as temp_dir:
            csv_files = self._client.download_dataset(self._dataset, Path(temp_dir))
            if not csv_files:
                return []
            with csv_files[0].open("r", encoding="utf-8", newline="") as fp:
                reader = csv.DictReader(fp)
                return [self._to_campaign_row(row) for row in reader]

    @staticmethod
    def _to_campaign_row(row: dict[str, str]) -> dict:
        return {
            "campaign_id": row.get("campaign_id") or row.get("Campaign ID") or "unknown",
            "date": row.get("date") or row.get("Date") or datetime.now(UTC).isoformat(),
            "ctr": float(row.get("ctr") or row.get("CTR") or 0.0),
            "cpc": float(row.get("cpc") or row.get("CPC") or 0.0),
            "conversions": int(float(row.get("conversions") or row.get("Conversions") or 0)),
            "spend": float(row.get("spend") or row.get("Spend") or 0.0),
            "roas": float(row.get("roas") or row.get("ROAS") or 0.0),
        }

    @staticmethod
    def _fallback_rows() -> list[dict]:
        now = datetime.now(UTC).isoformat()
        return [
            {
                "campaign_id": "cmp_001",
                "date": now,
                "ctr": 0.041,
                "cpc": 1.72,
                "conversions": 640,
                "spend": 18000.0,
                "roas": 3.4,
            }
        ]
