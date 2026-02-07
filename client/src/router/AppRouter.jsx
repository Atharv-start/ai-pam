import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Tasks from "../pages/Tasks";
import Calendar from "../pages/Calendar";
import Messages from "../pages/Messages";
import Life from "../pages/Life";
import Settings from "../pages/settings/Settings";
import PlanMyDay from "../pages/PlanMyDay";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/life" element={<Life />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/plan" element={<PlanMyDay />} />
    </Routes>
  );
}

export default AppRouter;
