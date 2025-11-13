import express from "express";
import { testGemini } from "../controllers/geminiController.js";

const router = express.Router();

router.get("/test", testGemini);

export default router;