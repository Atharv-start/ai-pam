import React from "react";
import { NavLink } from "react-router-dom";

const items = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/tasks", label: "Tasks" },
  { path: "/calendar", label: "Calendar" },
  { path: "/messages", label: "Messages" },
  { path: "/life", label: "Life" },
  { path: "/settings", label: "Settings" },
];

function Sidebar() {
  return (
    <aside className="w-64 h-screen flex flex-col border-r border-white/5">
      <div className="p-6 font-bold text-lg">AI-PAM</div>

      <nav className="flex-1 px-3 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-md text-sm ${
                isActive
                  ? "bg-indigo-600"
                  : "text-gray-300 hover:bg-white/5"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="h-6" />
    </aside>
  );
}

export default Sidebar;
