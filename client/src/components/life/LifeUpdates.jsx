import React, { useState } from "react";
import Card from "../ui/Card";

function LifeUpdates() {
  const [updates, setUpdates] = useState([
    "Workout completed",
    "Slept 7h",
    "Studied AI Engineering",
  ]);
  const [input, setInput] = useState("");

  const addUpdate = () => {
    if (!input.trim()) return;
    setUpdates([input, ...updates]);
    setInput("");
  };

  return (
    <Card>
      <h3 className="font-semibold mb-3">Life Updates</h3>

      <div className="flex gap-2 mb-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add life update..."
          className="flex-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
        />
        <button
          onClick={addUpdate}
          className="bg-blue-600 px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2 text-sm text-gray-300">
        {updates.map((u, i) => (
          <li
            key={i}
            className="bg-[#020617] px-3 py-2 rounded border border-white/10"
          >
            {u}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default LifeUpdates;
