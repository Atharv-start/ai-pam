import express from "express";
import {
  getSettings,
  saveSettings
} from "../controllers/settingsController.js";

const router = express.Router();

// Get notification settings
router.get("/", getSettings);

// Save notification settings
router.post("/", saveSettings);

export default router;
