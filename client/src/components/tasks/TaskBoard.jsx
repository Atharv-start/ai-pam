import React, { useState } from "react";
import TaskCard from "./TaskCard";

function TaskBoard() {
  const [tasks, setTasks] = useState([
    "Design UI",
    "Fix bugs",
    "Integrate AI"
  ]);

  return (
    <div className="space-y-2">
      {tasks.map((t, i) => (
        <TaskCard key={i} title={t} />
      ))}
    </div>
  );
}

export default TaskBoard;
