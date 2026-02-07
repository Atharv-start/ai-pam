import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import DailyPlan from "../components/dashboard/DailyPlan";
import Card from "../components/ui/Card";

function PlanMyDay() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6 pb-32">
        <Card>
          <h2 className="text-2xl font-bold mb-1">Plan My Day</h2>
          <p className="text-gray-400">
            Your AI-generated plan to stay focused and productive.
          </p>
        </Card>

        <DailyPlan />

        <Card>
          <h3 className="font-semibold mb-2">Tips from AI</h3>
          <ul className="text-sm text-gray-400 list-disc pl-5 space-y-1">
            <li>Work on high-focus tasks in the morning</li>
            <li>Batch meetings together</li>
            <li>Leave evenings for review & planning</li>
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}

export default PlanMyDay;
