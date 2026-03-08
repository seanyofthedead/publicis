import { useState } from "react";
import { useDispatch } from "react-redux";

import { askAssistant } from "../../../features/chat/chatApi";
import { addMessage, setChatError, setChatLoading } from "../../../features/chat/chatSlice";
import { useLocalStorage } from "../../../hooks/useLocalStorage";
import { MessageBubble } from "./MessageBubble";
import { SuggestedQuestions } from "./SuggestedQuestions";
import type { ChatMessage } from "../../../features/chat/chatTypes";
import { CitationCard } from "./CitationCard";

export function ChatInterface() {
  const dispatch = useDispatch();
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>("assistant_messages", []);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(currentQuery: string) {
    if (!currentQuery.trim()) {
      return;
    }
    const userMessage: ChatMessage = { role: "user", content: currentQuery };
    setMessages((prev) => [...prev, userMessage]);
    dispatch(addMessage(userMessage));
    setQuery("");
    setLoading(true);
    dispatch(setChatLoading());
    try {
      const response = await askAssistant(currentQuery);
      setMessages((prev) => [...prev, response]);
      dispatch(addMessage(response));
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Assistant request failed";
      dispatch(setChatError(message));
      setMessages((prev) => [...prev, { role: "assistant", content: message }]);
    }
    setLoading(false);
  }

  const latestAssistant = [...messages].reverse().find((message) => message.role === "assistant");

  return (
    <section style={{ display: "grid", gap: 12 }}>
      <SuggestedQuestions onSelect={submit} />
      <div style={{ display: "grid", gap: 8 }}>
        {messages.map((message, idx) => (
          <MessageBubble key={idx} message={message} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask about campaign performance..."
          style={{ flex: 1 }}
        />
        <button onClick={() => void submit(query)} disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
      {latestAssistant?.citations?.length ? (
        <div style={{ display: "grid", gap: 8 }}>
          <h3>Evidence</h3>
          {latestAssistant.citations.map((citation) => (
            <CitationCard key={citation.id} citation={citation} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
