import express from "express";
import db from "../database/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.prepare("SELECT * FROM calendar_events").all());
});

router.post("/", (req, res) => {
  const { title, date } = req.body;
  db.prepare("INSERT INTO calendar_events (title, date) VALUES (?, ?)").run(title, date);
  res.json({ success: true });
});

export default router;
