export interface Campaign {
  id: string;
  name: string;
  channel: string;
  status: "active" | "paused" | "completed";
  ctr: number;
  cpc: number;
  conversions: number;
  spend: number;
  roas: number;
  budget: number;
  reach: number;
}

export interface CampaignTrendPoint {
  date: string;
  ctr: number;
  spend: number;
  conversions: number;
}
