from pydantic import BaseModel


class Campaign(BaseModel):
    id: str
    name: str
    channel: str = "Unknown"
    status: str = "active"
    ctr: float
    cpc: float
    spend: float
    conversions: int
    roas: float
    budget: float = 0.0
    reach: int = 0
