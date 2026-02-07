import express from "express";
import { syncCalendarEvents } from "../controllers/calendarController.js";

const router = express.Router();

router.get("/sync", syncCalendarEvents);

export default router;
