import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  res.json({ reply: "Got it. I’ll take care of this." });
});

export default router;
