import { LineChart } from "../../../components/charts/LineChart";
import { toPerformanceSeries } from "../../../utils/chartHelpers";
import type { Campaign } from "../../../features/campaigns/campaignTypes";

interface TrendChartProps {
  campaigns: Campaign[];
}

export function TrendChart({ campaigns }: TrendChartProps) {
  const data = toPerformanceSeries(campaigns);

  return (
    <section>
      <h2>ROAS Trend by Campaign</h2>
      <LineChart data={data} xKey="name" yKey="roas" />
    </section>
  );
}
