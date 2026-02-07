import { oauth2Client } from "../auth/googleClient.js";
import User from "../models/User.js";

export const googleLogin = (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: ["https://www.googleapis.com/auth/calendar"],
    prompt: "consent",
  });

  res.redirect(url);
};

export const googleCallback = async (req, res) => {
  const { code } = req.query;

  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);

  let user = await User.findOne({ email: "test@example.com" });

  if (!user) {
    user = await User.create({
      email: "test@example.com",
      google: {
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiryDate: tokens.expiry_date,
      },
    });
  } else {
    user.google = {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token || user.google.refreshToken,
      expiryDate: tokens.expiry_date,
    };
    await user.save();
  }

  res.send("Google Calendar Connected Successfully");
};
