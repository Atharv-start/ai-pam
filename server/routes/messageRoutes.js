import express from "express";
import {
  getMessages,
  addMessage
} from "../controllers/messageController.js";

const router = express.Router();

// Get all messages / drafts
router.get("/", getMessages);

// Create message draft
router.post("/", addMessage);

export default router;
