import React from "react";
import AppRouter from "./router/AppRouter";
import CommandPalette from "./components/command/CommandPalette";
import AIDock from "./components/chat/AIDock";

function App() {
  return (
    <>
      <AppRouter />
      <CommandPalette />
      <AIDock />
    </>
  );
}

export default App;
