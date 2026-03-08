import type { AnalyticsOverview } from "../../../features/analytics/analyticsTypes";
import { formatCurrency, formatNumber, formatPercent } from "../../../utils/formatters";

interface KPICardsProps {
  analytics: AnalyticsOverview;
}

export function KPICards({ analytics }: KPICardsProps) {
  const cards = [
    { label: "CTR", value: formatPercent(analytics.ctr) },
    { label: "CPC", value: formatCurrency(analytics.cpc) },
    { label: "ROAS", value: analytics.roas.toFixed(2) },
    { label: "Conversions", value: formatNumber(analytics.conversions) },
    { label: "Spend", value: formatCurrency(analytics.spend) },
    { label: "Reach", value: formatNumber(analytics.reach) },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
      {cards.map((card) => (
        <article key={card.label} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12 }}>
          <p style={{ margin: 0, color: "#6b7280" }}>{card.label}</p>
          <h3 style={{ margin: "8px 0 0 0" }}>{card.value}</h3>
        </article>
      ))}
    </div>
  );
}
