import type { ChatMessage } from "../../../features/chat/chatTypes";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const align = message.role === "assistant" ? "flex-start" : "flex-end";
  const bg = message.role === "assistant" ? "#eef2ff" : "#d1fae5";

  return (
    <div style={{ display: "flex", justifyContent: align }}>
      <div style={{ maxWidth: "70%", background: bg, borderRadius: 8, padding: 10 }}>
        <p style={{ margin: 0 }}>{message.content}</p>
      </div>
    </div>
  );
}
