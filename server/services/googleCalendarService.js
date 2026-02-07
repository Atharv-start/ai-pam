import { google } from "googleapis";
import { oauth2Client } from "../auth/googleAuth.js";

export const getCalendarClient = (tokens) => {
  oauth2Client.setCredentials(tokens);

  return google.calendar({
    version: "v3",
    auth: oauth2Client
  });
};
