import React, { useState } from "react";
import Card from "../ui/Card";

function DockedChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-blue-600 p-4 rounded-full shadow-lg"
      >
        🤖
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          <div className="relative w-full sm:w-[420px] h-full bg-[#0b1220] border-l border-white/10 p-4 flex flex-col">
            <h2 className="text-lg font-semibold mb-3">
              AI Assistant
            </h2>

            <div className="flex-1 space-y-2 overflow-y-auto">
              <Card>
                Hi 👋 I’m your AI assistant. How can I help?
              </Card>
            </div>

            <div className="mt-3 flex gap-2">
              <input
                className="flex-1 bg-black/30 rounded px-3 py-2"
                placeholder="Ask anything..."
              />
              <button className="bg-blue-600 px-4 rounded">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DockedChat;
