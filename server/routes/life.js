import express from "express";
import db from "../database/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.prepare("SELECT * FROM life_updates").all());
});

router.post("/", (req, res) => {
  const { category, content } = req.body;
  db.prepare("INSERT INTO life_updates (category, content) VALUES (?, ?)").run(category, content);
  res.json({ success: true });
});

export default router;
