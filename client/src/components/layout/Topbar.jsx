import React from "react";

function TopBar({ onPlanMyDay }) {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-b border-white/5">
      <div className="flex items-center gap-4 text-sm text-gray-300">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          AI Online
        </span>
        <span>Ctrl + K</span>
        <span>/ to chat</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onPlanMyDay}
          className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-md text-sm font-medium"
        >
          Plan My Day
        </button>
        <button className="text-sm text-gray-300 hover:text-white">
          Logout
        </button>
      </div>
    </div>
  );
}

export default TopBar;
