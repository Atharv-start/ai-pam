import express from "express";
import cors from "cors";

import tasks from "./routes/tasks.js";
import calendar from "./routes/calendar.js";
import life from "./routes/life.js";
import plan from "./routes/plan.js";
import chat from "./routes/chat.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/tasks", tasks);
app.use("/api/calendar", calendar);
app.use("/api/life", life);
app.use("/api/plan", plan);
app.use("/api/chat", chat);

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
