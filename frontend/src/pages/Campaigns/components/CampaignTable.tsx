import { Link } from "react-router-dom";

import { DataTable } from "../../../components/shared/DataTable";
import type { Campaign } from "../../../features/campaigns/campaignTypes";
import { formatCurrency, formatPercent } from "../../../utils/formatters";

interface CampaignTableProps {
  campaigns: Campaign[];
}

export function CampaignTable({ campaigns }: CampaignTableProps) {
  return (
    <DataTable
      rows={campaigns}
      columns={[
        {
          key: "name",
          label: "Campaign",
          render: (value, row) => <Link to={`/campaigns/${row.id}`}>{String(value)}</Link>,
        },
        { key: "channel", label: "Channel" },
        {
          key: "ctr",
          label: "CTR",
          render: (value) => formatPercent(Number(value)),
        },
        {
          key: "cpc",
          label: "CPC",
          render: (value) => formatCurrency(Number(value)),
        },
        {
          key: "roas",
          label: "ROAS",
          render: (value) => Number(value).toFixed(2),
        },
      ]}
    />
  );
}
