import React, { useState } from "react";
import Card from "../../components/ui/Card";

function AIPreferences() {
  const [tone, setTone] = useState("Professional");
  const [autoPlan, setAutoPlan] = useState(true);

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-4">AI Preferences</h2>

      <div className="space-y-4">

        <div>
          <label className="text-sm">Communication Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full mt-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
          >
            <option>Professional</option>
            <option>Friendly</option>
            <option>Concise</option>
            <option>Confident</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <span>Auto-generate daily plans</span>
          <button
            onClick={() => setAutoPlan(!autoPlan)}
            className={`px-4 py-1 rounded ${
              autoPlan ? "bg-green-600" : "bg-gray-600"
            }`}
          >
            {autoPlan ? "On" : "Off"}
          </button>
        </div>

      </div>
    </Card>
  );
}

export default AIPreferences;
