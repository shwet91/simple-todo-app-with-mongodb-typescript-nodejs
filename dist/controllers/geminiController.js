"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateGeminiResponse = void 0;
const geminiService_1 = require("../services/geminiService");
const generateGeminiResponse = async (req, res) => {
    try {
        const { data } = req.body;
        if (!data) {
            res.status(400).json({ error: "Prompt is required in the payload" });
            return;
        }
        const response = await (0, geminiService_1.generateHormonalReport)(data);
        res.status(200).json({ response });
    }
    catch (error) {
        console.error("Error calling Gemini API:", error);
        res.status(500).json({ error: "Failed to process the request" });
    }
};
exports.generateGeminiResponse = generateGeminiResponse;
//# sourceMappingURL=geminiController.js.map