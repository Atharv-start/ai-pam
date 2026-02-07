import React, { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";

function Settings() {
  const [tone, setTone] = useState("Professional");
  const [notifications, setNotifications] = useState(true);
  const [email, setEmail] = useState("atharv@example.com");

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* LEFT NAV */}
        <div className="space-y-2">
          {["General", "AI Preferences", "Notifications", "Account", "Privacy"].map(
            (item) => (
              <div
                key={item}
                className="px-3 py-2 rounded bg-[#020617] border border-white/10 hover:bg-white/5 cursor-pointer"
              >
                {item}
              </div>
            )
          )}
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-3 space-y-6">

          {/* AI PREFERENCES */}
          <Card>
            <h3 className="font-semibold mb-3">AI Preferences</h3>
            <label className="text-sm">Communication Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full mt-2 bg-[#020617] border border-white/10 px-3 py-2 rounded"
            >
              <option>Professional</option>
              <option>Friendly</option>
              <option>Concise</option>
              <option>Confident</option>
            </select>
          </Card>

          {/* NOTIFICATIONS */}
          <Card>
            <h3 className="font-semibold mb-3">Notifications</h3>
            <div className="flex justify-between items-center">
              <span>Email & App Notifications</span>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`px-4 py-1 rounded ${
                  notifications ? "bg-green-600" : "bg-gray-600"
                }`}
              >
                {notifications ? "On" : "Off"}
              </button>
            </div>
          </Card>

          {/* ACCOUNT */}
          <Card>
            <h3 className="font-semibold mb-3">Account</h3>
            <label className="text-sm">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-2 bg-[#020617] border border-white/10 px-3 py-2 rounded"
            />
            <button className="mt-3 text-red-400">
              Sign out of all devices
            </button>
          </Card>

          {/* PRIVACY */}
          <Card>
            <h3 className="font-semibold mb-3">Privacy & Data</h3>
            <p className="text-gray-400 text-sm">
              You can clear AI memory and export your data anytime.
            </p>
            <button className="mt-3 bg-red-600 px-4 py-2 rounded">
              Clear AI Memory
            </button>
          </Card>

        </div>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
