import { Link } from "react-router-dom";

import type { Campaign } from "../../../features/campaigns/campaignTypes";
import { formatCurrency, formatPercent } from "../../../utils/formatters";

interface CampaignOverviewProps {
  campaigns: Campaign[];
}

export function CampaignOverview({ campaigns }: CampaignOverviewProps) {
  return (
    <section>
      <h2>Campaign Snapshot</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: 8 }}>Campaign</th>
            <th style={{ textAlign: "left", padding: 8 }}>CTR</th>
            <th style={{ textAlign: "left", padding: 8 }}>CPC</th>
            <th style={{ textAlign: "left", padding: 8 }}>ROAS</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id}>
              <td style={{ padding: 8 }}>
                <Link to={`/campaigns/${campaign.id}`}>{campaign.name}</Link>
              </td>
              <td style={{ padding: 8 }}>{formatPercent(campaign.ctr)}</td>
              <td style={{ padding: 8 }}>{formatCurrency(campaign.cpc)}</td>
              <td style={{ padding: 8 }}>{campaign.roas.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
