import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { LineChart } from "../../components/charts/LineChart";
import { useCampaigns } from "../../hooks/useCampaigns";
import { formatCurrency, formatPercent } from "../../utils/formatters";

export function CampaignDetailPage() {
  const { id } = useParams();
  const campaignsState = useCampaigns();
  const campaign = useMemo(() => campaignsState.items.find((item) => item.id === id), [campaignsState.items, id]);

  if (!campaign) {
    if (campaignsState.error) {
      return <div>{campaignsState.error}</div>;
    }
    return <div>Campaign not found.</div>;
  }

  const trendData = [
    { day: "Mon", ctr: campaign.ctr * 0.94 },
    { day: "Tue", ctr: campaign.ctr * 0.98 },
    { day: "Wed", ctr: campaign.ctr * 1.01 },
    { day: "Thu", ctr: campaign.ctr * 0.97 },
    { day: "Fri", ctr: campaign.ctr },
  ];

  return (
    <section style={{ display: "grid", gap: 16 }}>
      <h1>{campaign.name}</h1>
      <p>
        Channel: {campaign.channel} - Status: {campaign.status}
      </p>
      <div>
        <strong>CTR:</strong> {formatPercent(campaign.ctr)} | <strong>CPC:</strong> {formatCurrency(campaign.cpc)} |{" "}
        <strong>ROAS:</strong> {campaign.roas.toFixed(2)}
      </div>
      <LineChart data={trendData} xKey="day" yKey="ctr" />
    </section>
  );
}
