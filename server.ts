import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK securely on the server
let ai: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. AI features will run in mock mode.");
      return null;
    }
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", time: new Date().toISOString() });
});

// AI Coach Endpoint
app.post("/api/coach", async (req, res) => {
  try {
    const { message, userProfile, history } = req.body;

    const client = getGeminiClient();
    if (!client) {
      // Fallback mock mode if API key is not configured
      return res.json({
        text: `**[Demo Coach Mode]** It looks like the Gemini API key is not set up in your secrets. Here's a helpful simulated coach response:\n\nGreat job on keeping up with your workouts! Since your goal is **${userProfile?.goal || "general fitness"}**, I recommend aiming for 3-4 sessions per week with a focus on progressive overload. Ensure you are getting at least **${userProfile?.weight ? Math.round(userProfile.weight * 1.6) : 120}g of protein** and drinking **${userProfile?.hydrationGoal || "2.5"}L of water** daily. Keep striving for consistency!`,
      });
    }

    const systemInstruction = `You are "Aura", an elite AI Fitness & Wellness Coach.
Your tone is encouraging, scientific, practical, and highly motivating.
You are helping a user with the following profile:
- Name: ${userProfile?.name || "Fitness Enthusiast"}
- Age: ${userProfile?.age || "N/A"}
- Weight: ${userProfile?.weight || "N/A"} kg
- Height: ${userProfile?.height || "N/A"} cm
- Goal: ${userProfile?.goal || "Overall Health"}
- Activity Level: ${userProfile?.activityLevel || "N/A"}
- Workout Style: ${userProfile?.workoutStyle || "Balanced"}

Provide concise, highly personalized fitness, recovery, and nutrition advice. Use Markdown formatting (bold, bullet points, numbered lists). Do not overcomplicate, keep it actionable and easy to read.`;

    const contents = [];
    
    // Add context from history if available
    if (history && Array.isArray(history)) {
      history.slice(-5).forEach((h: { sender: string; text: string }) => {
        contents.push({
          role: h.sender === "user" ? "user" : "model",
          parts: [{ text: h.text }],
        });
      });
    }
    
    // Add current user message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to communicate with AI Coach.", details: error.message });
  }
});

// Serve Frontend
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running at http://0.0.0.0:${PORT}`);
  });
}

setupServer();
