import React from "react";
import Card from "../ui/Card";

function ConnectedApps() {
  const apps = [
    { name: "Gmail", status: "Connected" },
    { name: "Google Calendar", status: "Connected" },
    { name: "Slack", status: "Not Connected" },
  ];

  return (
    <Card>
      <h3 className="font-semibold mb-3">Connected Apps</h3>
      <div className="space-y-2">
        {apps.map((app, i) => (
          <div
            key={i}
            className="flex justify-between px-3 py-2 rounded bg-[#020617] border border-white/10"
          >
            <span>{app.name}</span>
            <span
              className={
                app.status === "Connected"
                  ? "text-green-400"
                  : "text-gray-400"
              }
            >
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default ConnectedApps;
