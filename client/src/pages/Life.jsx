import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import LifeUpdates from "../components/life/LifeUpdates";

function Life() {
  return (
    <DashboardLayout>
      <div className="space-y-6">

        <h1 className="text-2xl font-bold">Life Assistant</h1>

        {/* TOP SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="font-semibold">Health</h3>
            <p className="text-gray-400">Workout: 3/5 days</p>
            <p className="text-gray-400">Sleep: 7h avg</p>
          </Card>

          <Card>
            <h3 className="font-semibold">Learning</h3>
            <p className="text-gray-400">Skill: AI Engineering</p>
            <p className="text-gray-400">Progress: 60%</p>
          </Card>

          <Card>
            <h3 className="font-semibold">Finance</h3>
            <p className="text-gray-400">Spend: ₹42,000</p>
            <p className="text-gray-400">Status: On track</p>
          </Card>
        </div>

        {/* LIFE UPDATES (THIS WAS MISSING) */}
        <LifeUpdates />

      </div>
    </DashboardLayout>
  );
}

export default Life;
