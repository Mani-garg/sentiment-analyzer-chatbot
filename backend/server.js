
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config(); // REQUIRED here


const app = express();
app.use(express.json());
app.use(cors());

// Use environment variable for your API key
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// POST /analyze
app.post("/analyze", async (req, res) => {
  try {
    const userText = req.body.text || "";

    const prompt = `
      Analyze the sentiment of the following text.
      Return ONLY JSON in this exact format:

      {
        "sentiment": "positive | negative | neutral",
        "confidence": 0-1,
        "explanation": "short reason"
      }

      Text: "${userText}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash", // or "gemini-2.5-flash" if available
      contents: prompt,
    });

    // ✅ text is a property, not a function
    let output = response.text || "";

    // Remove markdown fences if model adds them
    output = output
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    let json;
    try {
      json = JSON.parse(output);
    } catch (err) {
      return res.json({
        sentiment: "error",
        confidence: 0,
        explanation: "Model returned invalid JSON: " + output,
      });
    }

    res.json(json);
  } catch (error) {
    console.error(error);
    res.json({
      sentiment: "error",
      confidence: 0,
      explanation: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
