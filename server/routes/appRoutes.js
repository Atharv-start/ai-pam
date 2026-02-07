import express from "express";
import {
  getApps,
  connectApp
} from "../controllers/appController.js";

const router = express.Router();

// Get connected apps
router.get("/", getApps);

// Connect an app
router.post("/connect", connectApp);

export default router;
