import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import ChatWindow from "../components/chat/ChatWindow";
import TaskForm from "../components/tasks/TaskForm";
import AIDock from "../components/chat/DockedChat";

import TodoSection from "../components/dashboard/TodoSection";
import UsageAnalytics from "../components/dashboard/UsageAnalytics.jsx";
import ProfileSummary from "../components/dashboard/ProfileSummary";
import DailyPlan from "../components/dashboard/DailyPlan";
import ConnectedApps from "../components/dashboard/ConnectedApps";

import Card from "../components/ui/Card";

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 min-h-screen">

        {/* LEFT */}
        <div className="xl:col-span-3 space-y-6 pb-24">
          <Card>
            <h2 className="text-xl font-bold">Welcome back 👋</h2>
            <p className="text-gray-400">Your AI is ready.</p>
          </Card>

          <TaskForm />
          <TodoSection />
          <UsageAnalytics />
          <DailyPlan />
        </div>

        {/* RIGHT */}
        <div className="xl:col-span-1 relative">
          <div className="space-y-6 sticky top-24">
            <ProfileSummary />
            <ConnectedApps />
          </div>

          {/* Chat pinned to bottom */}
          <div className="fixed bottom-6 right-6 w-[340px]">
            <ChatWindow />
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;