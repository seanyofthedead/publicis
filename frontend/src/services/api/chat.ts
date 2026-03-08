import type { ChatMessage } from "../../features/chat/chatTypes";
import { apiPost } from "./client";

interface ChatPayload {
  query: string;
}

interface ChatResponse {
  message: string;
  citations: ChatMessage["citations"];
}

export async function sendChat(query: string): Promise<ChatMessage> {
  const response = await apiPost<ChatResponse, ChatPayload>("/chat/query", { query });
  return { role: "assistant", content: response.message, citations: response.citations };
}
