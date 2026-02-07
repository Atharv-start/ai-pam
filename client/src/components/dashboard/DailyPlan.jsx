import React, { useEffect, useState } from "react";
import Card from "../ui/Card";

function generatePlan() {
  return [
    "Focus on Design UI (9–11am)",
    "Fix critical bugs (11–1pm)",
    "Client call (3pm)",
    "AI review & planning (6pm)",
  ];
}

function DailyPlan() {
  const [plan, setPlan] = useState(generatePlan());
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // 🔥 Listen for Plan My Day trigger
  useEffect(() => {
    const handler = () => {
      setPlan(generatePlan());
      setLastUpdated(new Date());
    };

    window.addEventListener("plan-my-day", handler);
    return () => window.removeEventListener("plan-my-day", handler);
  }, []);

  return (
    <Card>
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-lg">AI Plan for Today</h3>
        <span className="text-xs text-gray-400">
          Updated {lastUpdated.toLocaleTimeString()}
        </span>
      </div>

      <div className="space-y-2">
        {plan.map((item, i) => (
          <div
            key={i}
            className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10"
          >
            {item}
          </div>
        ))}
      </div>
    </Card>
  );
}

export default DailyPlan;
