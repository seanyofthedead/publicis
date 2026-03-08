from src.analytics.anomaly_detector import detect_anomalies
from src.analytics.campaign_analyzer import summarize_campaign_performance
from src.analytics.correlation_engine import correlate_news_impact
from src.analytics.kpi_calculator import calculate_kpis
from src.analytics.trend_analyzer import detect_trends
from src.models.analytics import AnalyticsOverview
from src.repositories.analytics_repository import AnalyticsRepository


class AnalyticsService:
    def __init__(self, repository: AnalyticsRepository) -> None:
        self._repository = repository

    def get_overview(self) -> AnalyticsOverview:
        kpis = self._repository.get_latest()
        # Preserve existing calculator entrypoint while allowing repository-backed values.
        kpis = {**calculate_kpis(), **kpis}
        anomalies = detect_anomalies(kpis)
        trend_signals = detect_trends()
        campaign_summary = summarize_campaign_performance("portfolio")
        corr = correlate_news_impact() + trend_signals + [campaign_summary]
        return AnalyticsOverview(
            ctr=kpis["ctr"],
            cpc=kpis["cpc"],
            roas=kpis["roas"],
            conversions=kpis["conversions"],
            spend=kpis.get("spend", 0.0),
            pacing=kpis.get("pacing", 0.0),
            reach=kpis.get("reach", 0.0),
            anomalies=anomalies,
            correlations=corr,
        )
