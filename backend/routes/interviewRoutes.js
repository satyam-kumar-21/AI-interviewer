import express from "express";
import { startInterview, analyzeAnswer } from "../controllers/interviewController.js";

const router = express.Router();
router.post("/start", startInterview);
router.post("/analyze", analyzeAnswer);

export default router;