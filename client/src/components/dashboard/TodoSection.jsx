import React, { useState } from "react";
import Card from "../ui/Card";

function TodoSection() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Design UI", status: "today" },
    { id: 2, title: "Fix bugs", status: "today" },
    { id: 3, title: "Integrate AI", status: "upcoming" },
    { id: 4, title: "Project setup", status: "done" },
  ]);

  const toggleDone = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "done" ? "today" : "done" }
          : t
      )
    );
  };

  const renderList = (status, title) => (
    <Card>
      <h3 className="font-semibold mb-3">{title}</h3>
      <div className="space-y-2">
        {todos
          .filter((t) => t.status === status)
          .map((todo) => (
            <div
              key={todo.id}
              onClick={() => toggleDone(todo.id)}
              className={`cursor-pointer px-3 py-2 rounded border border-white/10 ${
                status === "done"
                  ? "line-through text-gray-400 bg-green-600/10"
                  : "bg-[#020617] hover:bg-white/5"
              }`}
            >
              {todo.title}
            </div>
          ))}
      </div>
    </Card>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {renderList("today", "Today")}
      {renderList("upcoming", "Upcoming")}
      {renderList("done", "Completed")}
    </div>
  );
}

export default TodoSection;
