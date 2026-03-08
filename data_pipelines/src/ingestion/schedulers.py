def cron_definitions() -> dict[str, str]:
    return {
        "kaggle_ingest": "0 3 * * *",
        "gdelt_ingest": "0 * * * *",
        "embedding_job": "30 * * * *",
    }
