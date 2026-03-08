from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AI Media Strategy Copilot API"
    environment: str = "local"
    api_prefix: str = "/api/v1"
    aws_region: str = "us-east-1"
    bedrock_model_id: str = "anthropic.claude-3-5-sonnet-latest-v1:0"
    api_key: str | None = None

    model_config = SettingsConfigDict(env_file=".env", env_prefix="APP_")


settings = Settings()
