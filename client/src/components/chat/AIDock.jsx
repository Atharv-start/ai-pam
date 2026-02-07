import React, { useState } from "react";
import ChatWindow from "./ChatWindow";

function AIDock() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 p-4 rounded-full shadow-xl"
      >
        🤖
      </button>

      {/* Dock */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 z-50 h-[60vh] bg-[#020617] border-t border-white/10 rounded-t-xl">
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
            <span className="font-semibold">AI Assistant</span>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="h-[calc(100%-48px)]">
            <ChatWindow />
          </div>
        </div>
      )}
    </>
  );
}

export default AIDock;
