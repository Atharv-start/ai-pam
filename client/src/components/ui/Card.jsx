import React from "react";

function Card({ children, className = "" }) {
  return (
    <div
      className={`glass rounded-xl p-4 hover-lift transition ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
