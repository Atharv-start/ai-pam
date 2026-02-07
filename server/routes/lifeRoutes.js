import express from "express";
import {
  getLife,
  addLife,
  deleteLife
} from "../controllers/lifeController.js";

const router = express.Router();

router.get("/", getLife);
router.post("/", addLife);
router.delete("/:id", deleteLife);

export default router;
