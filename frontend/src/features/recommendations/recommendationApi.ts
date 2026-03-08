import type { Recommendation } from "./recommendationTypes";
import { getRecommendations } from "../../services/api/recommendations";

export async function fetchRecommendations(campaignId: string): Promise<Recommendation[]> {
  const recommendations = await getRecommendations(campaignId);
  return recommendations.map((item, index) => ({
    ...item,
    id: item.id ?? `rec_${index + 1}`,
    priority: item.priority ?? "medium",
    evidence: item.evidence ?? [],
  }));
}
