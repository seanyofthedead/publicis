interface ExecutiveSummaryProps {
  summary: string;
}

export function ExecutiveSummary({ summary }: ExecutiveSummaryProps) {
  return (
    <article style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12 }}>
      <h3>Executive Summary</h3>
      <p>{summary}</p>
    </article>
  );
}
