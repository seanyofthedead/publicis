from src.models.campaign import Campaign


class CampaignRepository:
    def list(self) -> list[Campaign]:
        return [
            Campaign(
                id="cmp_001",
                name="Spring Launch",
                channel="Paid Social",
                status="active",
                ctr=0.041,
                cpc=1.72,
                spend=18000.0,
                conversions=640,
                roas=3.4,
                budget=25000.0,
                reach=230000,
            ),
            Campaign(
                id="cmp_002",
                name="Summer Retargeting",
                channel="Search",
                status="active",
                ctr=0.053,
                cpc=1.32,
                spend=22000.0,
                conversions=812,
                roas=4.1,
                budget=28000.0,
                reach=180000,
            ),
        ]
