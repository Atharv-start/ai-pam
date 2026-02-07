import express from "express";
import db from "../database/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.prepare("SELECT * FROM tasks").all());
});

router.post("/", (req, res) => {
  const { title } = req.body;
  db.prepare("INSERT INTO tasks (title, status) VALUES (?, ?)").run(title, "pending");
  res.json({ success: true });
});

router.put("/:id", (req, res) => {
  const { status } = req.body;
  db.prepare("UPDATE tasks SET status=? WHERE id=?").run(status, req.params.id);
  res.json({ success: true });
});

router.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM tasks WHERE id=?").run(req.params.id);
  res.json({ success: true });
});

export default router;
