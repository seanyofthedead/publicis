import type { CorrelationInsight } from "../../../features/analytics/analyticsTypes";

interface CorrelationDisplayProps {
  items: CorrelationInsight[];
}

export function CorrelationDisplay({ items }: CorrelationDisplayProps) {
  return (
    <section>
      <h3>Media Correlations</h3>
      <ul>
        {items.map((item) => (
          <li key={item.theme}>
            {item.theme}: {item.correlation.toFixed(2)} ({item.impact})
          </li>
        ))}
      </ul>
    </section>
  );
}
