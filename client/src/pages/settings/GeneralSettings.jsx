import React, { useState } from "react";
import Card from "../../components/ui/Card";

function GeneralSettings() {
  const [workHours, setWorkHours] = useState("10am – 7pm");
  const [timezone, setTimezone] = useState("Asia/Kolkata");

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-4">General</h2>

      <div className="space-y-4">

        <div>
          <label className="text-sm">Working Hours</label>
          <input
            value={workHours}
            onChange={(e) => setWorkHours(e.target.value)}
            className="w-full mt-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="text-sm">Timezone</label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full mt-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
          >
            <option>Asia/Kolkata</option>
            <option>UTC</option>
            <option>America/New_York</option>
          </select>
        </div>

      </div>
    </Card>
  );
}

export default GeneralSettings;
