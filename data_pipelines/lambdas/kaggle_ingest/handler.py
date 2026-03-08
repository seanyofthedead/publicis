from src.handlers.kaggle_handler import run_kaggle_ingestion


def handler(event, context):  # noqa: ANN001, D103
    _ = (event, context)
    rows = run_kaggle_ingestion()
    return {"statusCode": 200, "rows": len(rows)}
