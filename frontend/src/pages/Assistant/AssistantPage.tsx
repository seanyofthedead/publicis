import { ChatInterface } from "./components/ChatInterface";

export function AssistantPage() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h1>AI Assistant</h1>
      <p>Ask natural language questions and get grounded answers with citations.</p>
      <ChatInterface />
    </div>
  );
}
