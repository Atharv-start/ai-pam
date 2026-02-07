 import React from "react";
import Card from "../../components/ui/Card";

function PrivacySettings() {
  return (
    <Card>
      <h2 className="text-lg font-semibold mb-4">
        Privacy & Data
      </h2>

      <p className="text-gray-400 text-sm mb-4">
        Control how your data is stored and used by the system.
      </p>

      <div className="space-y-3">
        <button className="bg-red-600 px-4 py-2 rounded">
          Clear AI Memory
        </button>

        <button className="bg-gray-700 px-4 py-2 rounded">
          Export My Data
        </button>
      </div>
    </Card>
  );
}

export default PrivacySettings;
