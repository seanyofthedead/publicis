import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { fetchRecommendations } from "../../features/recommendations/recommendationApi";
import {
  setRecommendations,
  setRecommendationsError,
  setRecommendationsLoading,
} from "../../features/recommendations/recommendationSlice";
import { useRecommendations } from "../../hooks/useRecommendations";
import { AnomalyAlert } from "./components/AnomalyAlert";
import { CorrelationDisplay } from "./components/CorrelationDisplay";
import { RecommendationCard } from "./components/RecommendationCard";

export function InsightsPage() {
  const dispatch = useDispatch();
  const recommendationsState = useRecommendations();

  useEffect(() => {
    dispatch(setRecommendationsLoading());
    fetchRecommendations("cmp_001")
      .then((items) => dispatch(setRecommendations(items)))
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : "Failed to load recommendations";
        dispatch(setRecommendationsError(message));
      });
  }, [dispatch]);

  return (
    <section style={{ display: "grid", gap: 12 }}>
      <h1>Insights and Recommendations</h1>
      {recommendationsState.error ? <p>{recommendationsState.error}</p> : null}
      <AnomalyAlert message="Anomaly detected: CPC increased 11% against a flat conversion trend." />
      <CorrelationDisplay
        items={[
          { theme: "consumer_confidence", correlation: 0.62, impact: "positive" },
          { theme: "fuel_prices", correlation: -0.48, impact: "negative" },
        ]}
      />
      <div style={{ display: "grid", gap: 10 }}>
        {recommendationsState.items.map((recommendation) => (
          <RecommendationCard key={recommendation.id} recommendation={recommendation} />
        ))}
      </div>
    </section>
  );
}
