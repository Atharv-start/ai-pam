import React from "react";
import Card from "../ui/Card";

function DayPlanner({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <div className="relative w-full sm:w-[420px] h-full bg-[#0b1220] border-l border-white/10 p-6 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">
          🧠 AI Day Planner
        </h2>

        <p className="text-gray-400 mb-6">
          Today’s optimized plan
        </p>

        <div className="space-y-3">
          {[
            "09:00 – Focus: Design UI",
            "11:00 – Fix critical bugs",
            "13:00 – Break",
            "15:00 – Client Call",
            "18:00 – Review & Planning",
          ].map((item, i) => (
            <Card key={i}>{item}</Card>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button className="bg-gray-700 px-4 py-2 rounded">
            Regenerate
          </button>
          <button className="bg-blue-600 px-4 py-2 rounded">
            Save Plan
          </button>
        </div>
      </div>
    </div>
  );
}

export default DayPlanner;
