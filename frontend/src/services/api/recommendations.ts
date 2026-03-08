import type { Recommendation } from "../../features/recommendations/recommendationTypes";
import { apiPost } from "./client";

interface RecommendationPayload {
  campaign_id: string;
}

interface RecommendationResponse {
  campaign_id: string;
  recommendations: Recommendation[];
}

export async function getRecommendations(campaignId: string): Promise<Recommendation[]> {
  const response = await apiPost<RecommendationResponse, RecommendationPayload>(
    "/recommendations/generate",
    { campaign_id: campaignId },
  );
  return response.recommendations;
}
