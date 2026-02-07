import React from "react";
function Input(props) {
  return (
    <input
      {...props}
      className="w-full bg-[#020617] border border-slate-700 rounded px-3 py-2 text-white"
    />
  );
}

export default Input;
