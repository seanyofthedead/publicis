from src.services.analytics_service import AnalyticsService


def test_get_overview() -> None:
    service = AnalyticsService()
    overview = service.get_overview()
    assert overview.ctr > 0
    assert overview.roas > 0
