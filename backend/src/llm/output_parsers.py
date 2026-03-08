from src.models.recommendation import Recommendation


def parse_recommendations(_text: str) -> list[Recommendation]:
    return [
        Recommendation(
            title="Shift budget to high-performing channels",
            action="Move 12% spend from underperforming display to high-ROAS search ad groups.",
            expected_impact="Expected ROAS uplift of 8-12% over 2 weeks.",
        ),
        Recommendation(
            title="Refresh creative for audience fatigue segment",
            action="Replace top 2 fatigued creatives and test short-form variants.",
            expected_impact="Expected CTR improvement of 5-9%.",
        ),
    ]
