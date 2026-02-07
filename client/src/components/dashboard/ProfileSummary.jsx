import React from "react";
import Card from "../ui/Card";

function ProfileSummary() {
  return (
    <Card>
      <h3 className="font-semibold mb-2">Profile</h3>
      <p className="text-sm text-gray-400">Atharv Pandab</p>
      <p className="text-sm text-gray-400">AI Product Builder</p>

      <div className="mt-3 text-xs text-gray-400">
        <p>Work Hours: 10am – 7pm</p>
        <p>Tone: Professional</p>
      </div>
    </Card>
  );
}

export default ProfileSummary;
