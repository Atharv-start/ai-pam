import React, { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";

function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Prepare pitch deck", priority: "High", done: false },
    { id: 2, title: "Reply to emails", priority: "Medium", done: false },
    { id: 3, title: "Workout", priority: "Low", done: true },
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  const addTask = () => {
    if (!title.trim()) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        priority,
        done: false,
      },
    ]);
    setTitle("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>

      {/* Add Task */}
      <Card className="mb-4">
        <div className="flex flex-col md:flex-row gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            className="flex-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="bg-[#020617] border border-white/10 px-3 py-2 rounded"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <button
            onClick={addTask}
            className="bg-blue-600 px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </Card>

      {/* Task List */}
      <Card>
        <ul className="space-y-2">
          {tasks.map(task => (
            <li
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer flex justify-between px-3 py-2 rounded border border-white/10 ${
                task.done
                  ? "line-through text-gray-400 bg-green-600/10"
                  : "bg-[#020617]"
              }`}
            >
              <span>{task.title}</span>
              <span className="text-sm">{task.priority}</span>
            </li>
          ))}
        </ul>
      </Card>
    </DashboardLayout>
  );
}

export default Tasks;
