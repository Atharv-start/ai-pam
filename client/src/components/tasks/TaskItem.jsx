import React from "react";
function TaskItem({ task }) {
  return (
    <div className="flex items-center gap-3">
      <input type="checkbox" />
      <span>{task.title}</span>
    </div>
  );
}

export default TaskItem;
