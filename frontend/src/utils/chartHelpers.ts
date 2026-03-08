import type { Campaign } from "../features/campaigns/campaignTypes";

export function toPerformanceSeries(campaigns: Campaign[]) {
  return campaigns.map((campaign) => ({
    name: campaign.name,
    ctr: campaign.ctr,
    roas: campaign.roas,
    spend: campaign.spend,
  }));
}
