import React, { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";

function Messages() {
  const [approved, setApproved] = useState(false);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-4">Messages</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inbox */}
        <Card>
          <h3 className="font-semibold mb-2">Inbox</h3>
          <div className="bg-[#020617] px-3 py-2 rounded border border-white/10">
            Investor: “Are you available this week?”
          </div>
        </Card>

        {/* AI Draft */}
        <Card>
          <h3 className="font-semibold mb-2">AI Draft Reply</h3>
          <textarea
            rows={5}
            className="w-full bg-[#020617] border border-white/10 rounded px-3 py-2 mb-3"
            value={
              approved
                ? "Email sent successfully."
                : "Thanks for reaching out. I’m unavailable this week but happy to connect next week."
            }
            readOnly
          />

          {!approved && (
            <div className="flex gap-2">
              <button
                onClick={() => setApproved(true)}
                className="bg-green-600 px-4 py-2 rounded"
              >
                Approve & Send
              </button>
              <button className="bg-red-600 px-4 py-2 rounded">
                Reject
              </button>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}

export default Messages;
