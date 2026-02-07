import express from "express";

const router = express.Router();

router.get("/today", (req, res) => {
  res.json([
    "Finish key tasks",
    "Review calendar",
    "Workout / health",
    "Reflect & plan tomorrow"
  ]);
});

export default router;
