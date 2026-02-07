import React, { useState } from "react";
import Card from "../ui/Card";

function LifeCard({ title, items }) {
  const [logs, setLogs] = useState(items);

  const addLog = () => {
    const text = prompt(`Add update for ${title}`);
    if (text) {
      setLogs([{ text, time: "Just now" }, ...logs]);
    }
  };

  return (
    <Card>
      <h3 className="font-semibold mb-2">{title}</h3>

      <div className="space-y-1 text-sm text-gray-300">
        {logs.map((l, i) => (
          <div key={i}>
            • {l.text} <span className="text-gray-500">({l.time})</span>
          </div>
        ))}
      </div>

      <button
        onClick={addLog}
        className="mt-3 text-blue-400 text-sm"
      >
        + Add update
      </button>
    </Card>
  );
}

export default LifeCard;
