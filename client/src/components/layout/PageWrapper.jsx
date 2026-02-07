import React from "react";

function PageWrapper({ children }) {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="flex-1">{children}</div>

      {/* Soft Footer Zone */}
      <div className="h-32 bg-gradient-to-b from-transparent to-[#0b1220]" />
    </div>
  );
}

export default PageWrapper;
