import type { ChatMessage } from "./chatTypes";
import { sendChat } from "../../services/api/chat";

export async function askAssistant(query: string): Promise<ChatMessage> {
  return sendChat(query);
}
