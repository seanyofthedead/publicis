from pydantic_settings import BaseSettings, SettingsConfigDict


class PipelineSettings(BaseSettings):
    raw_bucket: str = "ai-media-strategy-copilot-dev-data"
    processed_bucket: str = "ai-media-strategy-copilot-dev-data"
    insights_table: str = "ai-media-strategy-copilot-dev-metadata"
    vector_index: str = "ai-media-strategy-copilot-dev-vectors"
    aws_region: str = "us-east-1"
    embedding_model_id: str = "amazon.titan-embed-text-v2:0"

    model_config = SettingsConfigDict(env_file=".env", env_prefix="PIPELINE_")
