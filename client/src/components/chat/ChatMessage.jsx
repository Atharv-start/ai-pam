import React from "react";
function ChatMessage({ message }) {
  return (
    <div
      className={`text-sm p-2 rounded ${
        message.role === "assistant"
          ? "bg-slate-800"
          : "bg-cyan-600 text-black"
      }`}
    >
      {message.text}
    </div>
  );
}

export default ChatMessage;
