import express, { Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = 3000;

app.use(express.json());

// Initialize the Google Gen AI client. 
// It will automatically use process.env.GEMINI_API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });



app.get("/", (req: Request, res: Response) => {
  res.send("Hello from typescript server !");
});

app.post("/api/gemini", async (req: Request, res: Response): Promise<any> => {
  try {
    const { data, prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required in the payload" });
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
