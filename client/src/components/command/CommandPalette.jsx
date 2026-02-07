import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../ui/Card";

const actions = [
  { label: "Go to Dashboard", path: "/dashboard" },
  { label: "Open Tasks", path: "/tasks" },
  { label: "Open Calendar", path: "/calendar" },
  { label: "Ask AI", path: "/dashboard" },
  { label: "Plan My Day", path: "/dashboard" },
];

function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center pt-32">
      <Card className="w-full max-w-lg">
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command..."
          className="w-full bg-[#020617] border border-white/10 px-3 py-2 rounded mb-3"
        />

        <div className="space-y-1">
          {actions
            .filter((a) =>
              a.label.toLowerCase().includes(query.toLowerCase())
            )
            .map((a, i) => (
              <div
                key={i}
                onClick={() => {
                  navigate(a.path);
                  setOpen(false);
                }}
                className="px-3 py-2 rounded bg-[#020617] hover:bg-white/10 cursor-pointer"
              >
                {a.label}
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
}

export default CommandPalette;
