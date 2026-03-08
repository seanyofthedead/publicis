interface CampaignFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function CampaignFilters({ query, onQueryChange }: CampaignFiltersProps) {
  return (
    <div>
      <label htmlFor="campaign-query">Search campaigns</label>
      <input
        id="campaign-query"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by campaign name"
      />
    </div>
  );
}
