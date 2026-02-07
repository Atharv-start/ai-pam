import db from "../database/db.js";

export const getApps = (req, res) => {
  res.json(db.prepare("SELECT * FROM connected_apps").all());
};

export const connectApp = (req, res) => {
  const { name } = req.body;
  db.prepare(
    "INSERT INTO connected_apps (name,status) VALUES (?,?)"
  ).run(name, "connected");
  res.json({ success: true });
};
