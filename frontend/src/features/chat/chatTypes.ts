export interface Citation {
  id: string;
  source_type: "campaign_data" | "news_article" | "analytics";
  title: string;
  snippet: string;
  url?: string;
  metadata?: {
    date?: string;
    relevance_score?: number;
  };
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
}
