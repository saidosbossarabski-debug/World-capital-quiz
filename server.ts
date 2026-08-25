import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization of Gemini client to prevent startup runtime crashes when GEMINI_API_KEY is unset/unconfigured in some deployment steps
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Clean server proxy endpoint with built-in retries and model fallback
app.post("/api/gemini/generate", async (req, res) => {
  try {
    const { prompt, responseMimeType } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const config: any = {};
    if (responseMimeType) {
      config.responseMimeType = responseMimeType;
    }

    const ai = getGeminiClient();
    const models = ["gemini-3.5-flash", "gemini-3.1-flash-lite"];
    let lastError: any = null;
    let fallbackSuccess = false;
    let response: any = null;

    for (const model of models) {
      let attempt = 0;
      const maxRetries = 2; // up to 3 attempts per model

      while (attempt <= maxRetries) {
        try {
          console.log(`[API Proxy] Generating content with model: ${model}, attempt: ${attempt + 1}/${maxRetries + 1}`);
          response = await ai.models.generateContent({
            model,
            contents: prompt,
            config,
          });
          fallbackSuccess = true;
          break;
        } catch (error: any) {
          lastError = error;
          const msg = (error?.message || "").toLowerCase();
          const isTransient = msg.includes("503") || 
                              msg.includes("unavailable") || 
                              msg.includes("high demand") || 
                              msg.includes("rate limit") || 
                              msg.includes("exhausted") || 
                              msg.includes("429");

          if (isTransient) {
            attempt++;
            if (attempt <= maxRetries) {
              const delay = Math.pow(2, attempt) * 1000 + Math.random() * 500;
              console.warn(`[API Proxy] Transient failure with model ${model}. Retrying in ${delay.toFixed(0)}ms... Error: ${error?.message}`);
              await new Promise((resolve) => setTimeout(resolve, delay));
              continue;
            }
          }
          console.warn(`[API Proxy] Failed to use model ${model}. Moving to fallback/next step. Error: ${error?.message}`);
          break;
        }
      }

      if (fallbackSuccess) {
        break;
      }
    }

    if (!fallbackSuccess) {
      throw lastError || new Error("All model fallback options exhausted");
    }

    res.json({ text: response?.text || "" });
  } catch (error: any) {
    console.error("Gemini server error after fallbacks:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Setup Vite middleware for local dev, static serving for production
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start server:", err);
});
