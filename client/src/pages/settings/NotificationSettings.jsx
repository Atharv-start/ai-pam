import React, { useState } from "react";
import Card from "../../components/ui/Card";

function NotificationSettings() {
  const [email, setEmail] = useState(true);
  const [calendar, setCalendar] = useState(true);
  const [push, setPush] = useState(false);

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-4">Notifications</h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Email notifications</span>
          <button
            onClick={() => setEmail(!email)}
            className={`px-4 py-1 rounded ${
              email ? "bg-green-600" : "bg-gray-600"
            }`}
          >
            {email ? "On" : "Off"}
          </button>
        </div>

        <div className="flex justify-between">
          <span>Calendar reminders</span>
          <button
            onClick={() => setCalendar(!calendar)}
            className={`px-4 py-1 rounded ${
              calendar ? "bg-green-600" : "bg-gray-600"
            }`}
          >
            {calendar ? "On" : "Off"}
          </button>
        </div>

        <div className="flex justify-between">
          <span>Push notifications</span>
          <button
            onClick={() => setPush(!push)}
            className={`px-4 py-1 rounded ${
              push ? "bg-green-600" : "bg-gray-600"
            }`}
          >
            {push ? "On" : "Off"}
          </button>
        </div>

      </div>
    </Card>
  );
}

export default NotificationSettings;
