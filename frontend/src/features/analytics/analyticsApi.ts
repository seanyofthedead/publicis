import type { AnalyticsOverview } from "./analyticsTypes";
import { getAnalyticsOverview } from "../../services/api/analytics";

export async function fetchAnalytics(): Promise<AnalyticsOverview> {
  const overview = await getAnalyticsOverview();
  return {
    ...overview,
    spend: overview.spend ?? 0,
    pacing: overview.pacing ?? 0,
    reach: overview.reach ?? 0,
  };
}
