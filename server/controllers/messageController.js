import db from "../database/db.js";

export const getMessages = (req, res) => {
  res.json(db.prepare("SELECT * FROM messages").all());
};

export const addMessage = (req, res) => {
  const { type, to, subject, body } = req.body;
  const result = db.prepare(
    "INSERT INTO messages (type,to_address,subject,body,status) VALUES (?,?,?,?,?)"
  ).run(type, to, subject, body, "draft");
  res.json({ id: result.lastInsertRowid });
};
