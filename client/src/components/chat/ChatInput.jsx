import React, { useState } from "react";

function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  return (
    <div className="flex gap-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        className="flex-1 bg-[#020617] border border-white/10 rounded px-3 py-2 resize-none"
        placeholder="Ask AI..."
      />
      <button
        onClick={() => {
          onSend(text);
          setText("");
        }}
        className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition px-4 py-2 rounded"
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;
