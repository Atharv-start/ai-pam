import React, { useState } from "react";
import Card from "../../components/ui/Card";

function AccountSettings() {
  const [email, setEmail] = useState("atharv@example.com");

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-4">Account</h2>

      <div className="space-y-4">

        <div>
          <label className="text-sm">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
          />
        </div>

        <button className="bg-red-600 px-4 py-2 rounded">
          Logout from all devices
        </button>

      </div>
    </Card>
  );
}

export default AccountSettings;
