import type { Campaign } from "../../features/campaigns/campaignTypes";
import { apiGet } from "./client";

export function getCampaigns(): Promise<Campaign[]> {
  return apiGet<Campaign[]>("/campaigns");
}
