import { useAnalytics } from "../../hooks/useAnalytics";
import { useCampaigns } from "../../hooks/useCampaigns";
import { CampaignOverview } from "./components/CampaignOverview";
import { KPICards } from "./components/KPICards";
import { TrendChart } from "./components/TrendChart";

export function DashboardPage() {
  const analyticsState = useAnalytics();
  const campaignsState = useCampaigns();

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <h1>Campaign Dashboard</h1>
      {analyticsState.error ? <p>{analyticsState.error}</p> : null}
      {campaignsState.error ? <p>{campaignsState.error}</p> : null}
      <KPICards analytics={analyticsState} />
      <TrendChart campaigns={campaignsState.items} />
      <CampaignOverview campaigns={campaignsState.items} />
    </div>
  );
}
