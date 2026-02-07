import db from "../database/db.js";

export const getLife = (req, res) => {
  res.json(db.prepare("SELECT * FROM life_updates").all());
};

export const addLife = (req, res) => {
  const { content } = req.body;
  const result = db.prepare(
    "INSERT INTO life_updates (content) VALUES (?)"
  ).run(content);
  res.json({ id: result.lastInsertRowid });
};

export const deleteLife = (req, res) => {
  db.prepare("DELETE FROM life_updates WHERE id=?").run(req.params.id);
  res.json({ success: true });
};
