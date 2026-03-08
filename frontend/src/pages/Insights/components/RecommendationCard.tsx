import type { Recommendation } from "../../../features/recommendations/recommendationTypes";

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <article style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>{recommendation.title}</h3>
      <p>
        <strong>Priority:</strong> {recommendation.priority}
      </p>
      <p>{recommendation.action}</p>
      <p>
        <strong>Expected Impact:</strong> {recommendation.expected_impact}
      </p>
      <ul>
        {recommendation.evidence.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
