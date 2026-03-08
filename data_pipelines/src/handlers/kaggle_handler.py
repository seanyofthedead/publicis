from src.config.settings import PipelineSettings
from src.ingestion.kaggle_ingester import KaggleIngester
from src.processing.normalizer import normalize_campaign_rows
from src.storage.s3_client import S3Client

settings = PipelineSettings()


def run_kaggle_ingestion() -> list[dict]:
    rows = KaggleIngester().ingest()
    normalized = normalize_campaign_rows(rows)
    S3Client().write_json(settings.raw_bucket, "kaggle/latest.json", {"rows": normalized})
    return normalized


if __name__ == "__main__":
    run_kaggle_ingestion()
