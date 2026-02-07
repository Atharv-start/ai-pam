import React, { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

import GeneralSettings from "./GeneralSettings";
import AIPreferences from "./AIPreferences";
import NotificationSettings from "./NotificationSettings";
import AccountSettings from "./AccountSettings";
import PrivacySettings from "./PrivacySettings";

const tabs = [
  "General",
  "AI Preferences",
  "Notifications",
  "Account",
  "Privacy & Data"
];

function Settings() {
  const [active, setActive] = useState("General");

  const renderContent = () => {
    switch (active) {
      case "General":
        return <GeneralSettings />;
      case "AI Preferences":
        return <AIPreferences />;
      case "Notifications":
        return <NotificationSettings />;
      case "Account":
        return <AccountSettings />;
      case "Privacy & Data":
        return <PrivacySettings />;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* LEFT NAV */}
        <div className="space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`w-full text-left px-3 py-2 rounded ${
                active === tab
                  ? "bg-blue-600 text-white"
                  : "bg-[#020617] hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-3">
          {renderContent()}
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Settings;
