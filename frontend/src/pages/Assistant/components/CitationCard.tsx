import type { Citation } from "../../../features/chat/chatTypes";

interface CitationCardProps {
  citation: Citation;
}

export function CitationCard({ citation }: CitationCardProps) {
  return (
    <article style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 10 }}>
      <strong>{citation.title}</strong>
      <p>{citation.snippet}</p>
      <small>
        {citation.source_type}
        {citation.metadata?.date ? ` - ${citation.metadata.date}` : ""}
      </small>
    </article>
  );
}
