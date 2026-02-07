import React from "react";

function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`relative bg-blue-600 hover:bg-blue-700
      active:scale-95
      hover:shadow-[0_0_20px_rgba(37,99,235,0.6)]
      px-4 py-2 rounded font-medium
      ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
