import db from "../database/db.js";

export const getSettings = (req, res) => {
  res.json(
    db.prepare("SELECT * FROM notification_settings").get() || {}
  );
};

export const saveSettings = (req, res) => {
  const { email, calendar, push } = req.body;
  db.prepare(
    "DELETE FROM notification_settings"
  ).run();
  db.prepare(
    "INSERT INTO notification_settings (email,calendar,push) VALUES (?,?,?)"
  ).run(email, calendar, push);
  res.json({ success: true });
};
