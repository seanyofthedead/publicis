from src.handlers.embedding_handler import run_embedding_job


def handler(event, context):  # noqa: ANN001, D103
    _ = context
    documents = event.get("documents", [])
    count = run_embedding_job(documents)
    return {"statusCode": 200, "vectors": count}
