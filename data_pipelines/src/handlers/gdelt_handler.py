from src.config.settings import PipelineSettings
from src.ingestion.gdelt_ingester import GdeltIngester
from src.processing.cleaner import clean_text
from src.storage.s3_client import S3Client

settings = PipelineSettings()


def run_gdelt_ingestion() -> list[dict]:
    records = GdeltIngester().ingest()
    cleaned = [{**r, "text": clean_text(r["text"])} for r in records]
    S3Client().write_json(settings.raw_bucket, "gdelt/latest.json", {"records": cleaned})
    return cleaned
