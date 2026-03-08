import type { AnalyticsOverview } from "../../features/analytics/analyticsTypes";
import { apiGet } from "./client";

export function getAnalyticsOverview(): Promise<AnalyticsOverview> {
  return apiGet<AnalyticsOverview>("/analytics/overview");
}
