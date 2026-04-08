import { Router } from "express";
import { generateGeminiResponse } from "../controllers/geminiController";

const router = Router();

router.post("/gemini", generateGeminiResponse);

export default router;
