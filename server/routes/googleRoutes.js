import express from "express";
import { getAuthUrl, oauth2Client } from "../auth/googleAuth.js";
import db from "../database/db.js";

const router = express.Router();

router.get("/login", (req, res) => {
  res.redirect(getAuthUrl());
});

router.get("/callback", async (req, res) => {
  const { code } = req.query;

  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);

  db.prepare(`
    DELETE FROM google_tokens
  `).run();

  db.prepare(`
    INSERT INTO google_tokens 
    (access_token, refresh_token, scope, token_type, expiry_date)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    tokens.access_token,
    tokens.refresh_token,
    tokens.scope,
    tokens.token_type,
    tokens.expiry_date
  );

  res.redirect("http://localhost:5173/calendar");
});

export default router;
