import React from "react";

function MessageBubble({ role, text }) {
  return (
    <div className={`max-w-[80%] p-3 rounded ${role === "user" ? "bg-blue-600 ml-auto" : "bg-[#020617]"}`}>
      {text}
    </div>
  );
}

export default MessageBubble;
