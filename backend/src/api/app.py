from fastapi import Depends, FastAPI

from src.api.middleware.auth import require_api_key
from src.api.middleware.cors import configure_cors
from src.api.middleware.logging import request_timing_middleware
from src.api.routes import analytics, campaigns, chat, health, recommendations, retrieval
from src.config.settings import settings


def create_app() -> FastAPI:
    app = FastAPI(title=settings.app_name)
    configure_cors(app)
    app.middleware("http")(request_timing_middleware)

    app.include_router(health.router)
    protected_dependencies = [Depends(require_api_key)]
    app.include_router(campaigns.router, prefix=settings.api_prefix, dependencies=protected_dependencies)
    app.include_router(analytics.router, prefix=settings.api_prefix, dependencies=protected_dependencies)
    app.include_router(chat.router, prefix=settings.api_prefix, dependencies=protected_dependencies)
    app.include_router(retrieval.router, prefix=settings.api_prefix, dependencies=protected_dependencies)
    app.include_router(recommendations.router, prefix=settings.api_prefix, dependencies=protected_dependencies)
    return app
