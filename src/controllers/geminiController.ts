import { Request, Response } from "express";
import { generateHormonalReport } from "../services/geminiService";

export const generateGeminiResponse = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { data } = req.body as { data?: unknown };

    if (!data) {
      res.status(400).json({ error: "Prompt is required in the payload" });
      return;
    }

    const response = await generateHormonalReport(data);

    res.status(200).json({ response });
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({ error: "Failed to process the request" });
  }
};
