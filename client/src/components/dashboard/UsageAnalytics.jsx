import React from "react";
import Card from "../ui/Card";

function UsageAnalytics() {
  return (
    <Card>
      <h3 className="font-semibold mb-3">Usage Analytics</h3>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-2xl font-bold text-blue-400">42</p>
          <p className="text-xs text-gray-400">AI Actions</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-green-400">18</p>
          <p className="text-xs text-gray-400">Tasks Done</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-purple-400">6h</p>
          <p className="text-xs text-gray-400">Focus Time</p>
        </div>
      </div>
    </Card>
  );
}

export default UsageAnalytics;
