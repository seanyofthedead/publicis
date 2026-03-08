import { useMemo, useState } from "react";

import { useCampaigns } from "../../hooks/useCampaigns";
import { useDebounce } from "../../hooks/useDebounce";
import { CampaignFilters } from "./components/CampaignFilters";
import { CampaignTable } from "./components/CampaignTable";
import { PerformanceChart } from "./components/PerformanceChart";

export function CampaignListPage() {
  const campaignsState = useCampaigns();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 250);

  const filtered = useMemo(() => {
    const normalized = debouncedQuery.trim().toLowerCase();
    if (!normalized) {
      return campaignsState.items;
    }
    return campaignsState.items.filter((campaign) => campaign.name.toLowerCase().includes(normalized));
  }, [campaignsState.items, debouncedQuery]);

  return (
    <section style={{ display: "grid", gap: 16 }}>
      <h1>Campaign List</h1>
      {campaignsState.error ? <p>{campaignsState.error}</p> : null}
      <CampaignFilters query={query} onQueryChange={setQuery} />
      <CampaignTable campaigns={filtered} />
      <PerformanceChart campaigns={filtered} />
    </section>
  );
}
