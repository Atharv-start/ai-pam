import React, { useState } from "react";

function TaskForm() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div className="mb-4">
      <div className="flex gap-2">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 bg-[#020617] border border-white/10 px-3 py-2 rounded"
          placeholder="Add task"
        />
        <button
          onClick={addTask}
          className="bg-blue-600 px-4 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default TaskForm;
