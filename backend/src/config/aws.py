from dataclasses import dataclass


@dataclass(frozen=True)
class AwsConfig:
    region: str
    campaign_bucket: str
    news_bucket: str
    insights_table: str


def get_aws_config() -> AwsConfig:
    return AwsConfig(
        region="us-east-1",
        campaign_bucket="ai-media-campaign-data",
        news_bucket="ai-media-news-data",
        insights_table="ai-media-insights",
    )
