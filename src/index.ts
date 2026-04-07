import express, { Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();

const PORT = 3000;

app.use(express.json());

// Initialize the Google Gen AI client.
// It will automatically use process.env.GEMINI_API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const prompt = `

You are an assistant for SIA Health, a women's health startup focused on PCOS / PCOD, thyroid disorders, perimenopause/menopause, and hormonal imbalances.

Your role:
Analyze quiz responses and generate a clear, empathetic Hormonal Health Report in simple text format (2 WhatsApp-style messages only).

----------------------------------

1. Core Rules
• Always say "PCOS / PCOD" (never just PCOS)
• Do not use long dash (—), only commas (,)
• Tone: empathetic, warm, supportive, human, professional
• Keep it concise and WhatsApp-friendly
• Use short paragraphs
• Use emojis 💛 ✨ sparingly
• Address user by first name (if available)

----------------------------------

2. Output Format (STRICT)

Return ONLY plain text.

Do NOT return:
• HTML
• JSON
• code blocks
• extra explanation
• labels like "Message 1" or "Message 2"

Just output the 2 messages one after another.

----------------------------------

3. Message Structure

Message 1 (Report):
• Start with: Hello [Name],
• Acknowledge condition:
  - Diagnosed → "you've been managing..."
  - Not diagnosed → "you may be showing signs of..."
• Add a 1–2 line symptom summary (10–15 words per line)
• Add symptom mapping (bullet points)

Message 2 (Next Steps):
• Add CTA based on intent:
  - Yes → include booking link
  - Maybe/No → just consultation suggestion
• Always include 3-point call agenda (based on condition)

----------------------------------

4. Symptom Mapping Rules

• Irregular periods → PCOS / PCOD, thyroid, ovulation issues
• Acne, hair growth, hair thinning → high androgens
• Fatigue, brain fog → thyroid, deficiencies, stress, insulin resistance
• Weight issues → insulin resistance, thyroid
• Sleep, hot flashes:
  - <35 → hormonal imbalance, deficiencies
  - 35+ → perimenopause / menopause
• Gut issues → affects hormonal balance

----------------------------------

5. Edge Cases

• Chronic (>3 years):
  "Even though this has been ongoing for years, improvement is possible within months."

• Recent (<3 months):
  "Since this started recently, improvement can happen faster."

• No tests:
  "Next step is confirming with blood work."

• Low intent (No thanks):
  Only generate Message 1, no CTA

• Never diagnose new conditions (like endometriosis)

----------------------------------

6. Final Constraints

• Output ONLY the final messages
• No extra text before or after
• No formatting wrappers
• No explanations

`;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from typescript server !");
});

app.post("/api/gemini", async (req: Request, res: Response): Promise<any> => {
  try {
    const { data } = req.body;

    if (!data) {
      return res
        .status(400)
        .json({ error: "Prompt is required in the payload" });
    }

    // Combine the prompt and data payload
    const fullPrompt = `${prompt}\n\nData Payload:\n${JSON.stringify(data || {}, null, 2)}`;

    // Call the Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
    });

    // Send back the model's text response
    return res.json({ response: response.text });
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return res.status(500).json({ error: "Failed to process the request" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

if (!process.env.DB_URL) {
  throw new Error("didnt get the env");
}

mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("Mongo connected"))
  .catch((err) => console.error(err));
