export interface AnalyticsOverview {
  ctr: number;
  cpc: number;
  roas: number;
  conversions: number;
  spend: number;
  pacing: number;
  reach: number;
}

export interface CorrelationInsight {
  theme: string;
  correlation: number;
  impact: "positive" | "negative" | "neutral";
}
