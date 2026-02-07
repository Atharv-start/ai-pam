import db from "../database/db.js";

export const getTasks = (req, res) => {
  res.json(db.prepare("SELECT * FROM tasks").all());
};

export const addTask = (req, res) => {
  const { title, status, priority } = req.body;
  const result = db.prepare(
    "INSERT INTO tasks (title, status, priority) VALUES (?, ?, ?)"
  ).run(title, status, priority);
  res.json({ id: result.lastInsertRowid });
};

export const updateTask = (req, res) => {
  const { status } = req.body;
  db.prepare("UPDATE tasks SET status=? WHERE id=?")
    .run(status, req.params.id);
  res.json({ success: true });
};

export const deleteTask = (req, res) => {
  db.prepare("DELETE FROM tasks WHERE id=?").run(req.params.id);
  res.json({ success: true });
};
