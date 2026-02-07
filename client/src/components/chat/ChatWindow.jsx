import React, { useState } from "react";
import Card from "../ui/Card";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

function ChatWindow() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi 👋 I’m your AI assistant. How can I help today?" },
  ]);
  const [typing, setTyping] = useState(false);

  const send = (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Got it. I’ll take care of this." },
      ]);
      setTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed right-6 bottom-24 w-[300px] z-40">
      <Card className="flex flex-col h-[280px]">
        <div className="flex-1 overflow-y-auto space-y-2 p-3">
          {messages.map((m, i) => (
            <MessageBubble key={i} role={m.role} text={m.text} />
          ))}

          {typing && (
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <span className="animate-pulse">●</span>
              <span className="animate-pulse delay-100">●</span>
              <span className="animate-pulse delay-200">●</span>
              <span className="ml-2">AI is thinking</span>
            </div>
          )}
        </div>

        <div className="p-2 border-t border-white/10">
          <ChatInput onSend={send} />
        </div>
      </Card>
    </div>
  );
}

export default ChatWindow;
