import { BarChart } from "../../../components/charts/BarChart";
import type { Campaign } from "../../../features/campaigns/campaignTypes";

interface PerformanceChartProps {
  campaigns: Campaign[];
}

export function PerformanceChart({ campaigns }: PerformanceChartProps) {
  const data = campaigns.map((campaign) => ({ name: campaign.name, conversions: campaign.conversions }));
  return (
    <section>
      <h2>Conversion Volume</h2>
      <BarChart data={data} xKey="name" yKey="conversions" />
    </section>
  );
}
