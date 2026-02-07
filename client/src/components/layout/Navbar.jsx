import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-[#020617]">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden text-gray-300"
          onClick={onMenuClick}
        >
          ☰
        </button>

        <div>
          <h1 className="font-bold text-lg">AI-PAM</h1>
          <p className="text-xs text-gray-400">
            Personal Assistant Manager
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xs text-green-400 flex items-center gap-1">
          ● AI Online
        </span>

        <span className="text-xs text-gray-400 hidden md:block">
          Ctrl + K / to chat
        </span>

        <button
          onClick={() => navigate("/plan")}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm"
        >
          Plan My Day
        </button>

        <button className="text-sm text-gray-300 hover:text-white">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
