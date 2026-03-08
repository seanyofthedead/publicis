from src.handlers.gdelt_handler import run_gdelt_ingestion


def handler(event, context):  # noqa: ANN001, D103
    _ = (event, context)
    records = run_gdelt_ingestion()
    return {"statusCode": 200, "records": len(records)}
