from src.handlers.gdelt_handler import run_gdelt_ingestion
from src.handlers.kaggle_handler import run_kaggle_ingestion


def test_kaggle_ingestion() -> None:
    rows = run_kaggle_ingestion()
    assert len(rows) > 0


def test_gdelt_ingestion() -> None:
    records = run_gdelt_ingestion()
    assert len(records) > 0
