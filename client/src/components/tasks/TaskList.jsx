import React from "react";
import Card from "../ui/Card";

function TaskList() {
  const tasks = ["Design UI", "Fix bugs", "Integrate AI"];

  return (
    <Card>
      <h3 className="font-semibold mb-3">Your Tasks</h3>
      <ul className="space-y-2">
        {tasks.map((task, i) => (
          <li
            key={i}
            className="bg-[#020617] px-3 py-2 rounded border border-white/5"
          >
            {task}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default TaskList;
