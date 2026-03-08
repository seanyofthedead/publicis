from fastapi import Header, HTTPException

from src.config.settings import settings

def require_api_key(x_api_key: str | None = Header(default=None)) -> None:
    if x_api_key is None:
        raise HTTPException(status_code=401, detail="Missing API key")
    if settings.api_key and x_api_key != settings.api_key:
        raise HTTPException(status_code=401, detail="Invalid API key")
