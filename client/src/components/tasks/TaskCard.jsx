import React, { useState } from "react";

function TaskCard({ title }) {
  const [done, setDone] = useState(false);

  return (
    <div
      onClick={() => setDone(!done)}
      className={`cursor-pointer px-3 py-2 rounded border border-white/10
  hover:scale-[1.02] hover:shadow-lg
  transition
  ${
    done
      ? "bg-green-600/20 line-through text-gray-400"
      : "bg-[#020617]"
  }`}

    >
      {title}
    </div>
  );
}

export default TaskCard;
