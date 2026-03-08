import type { Campaign } from "./campaignTypes";
import { getCampaigns } from "../../services/api/campaigns";

export async function fetchCampaigns(): Promise<Campaign[]> {
  const campaigns = await getCampaigns();
  return campaigns.map((campaign) => ({
    ...campaign,
    channel: campaign.channel ?? "Unknown",
    status: campaign.status ?? "active",
    budget: campaign.budget ?? campaign.spend,
    reach: campaign.reach ?? 0,
  }));
}
