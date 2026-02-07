import { google } from "googleapis";
import db from "../database/db.js";
import { oauth2Client } from "../auth/googleAuth.js";

export async function syncCalendarEvents(req, res) {
  const token = db.prepare(
    "SELECT * FROM google_tokens LIMIT 1"
  ).get();

  if (!token) {
    return res.status(401).json({ message: "Google not connected" });
  }

  oauth2Client.setCredentials(token);

  const calendar = google.calendar({
    version: "v3",
    auth: oauth2Client,
  });

  const response = await calendar.events.list({
    calendarId: "primary",
    maxResults: 10,
    singleEvents: true,
    orderBy: "startTime",
  });

  res.json(response.data.items);
}
