import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { z } from "zod";

dotenv.config();

// Schema constraints for Gemini requests validation
const generateRequestSchema = z.object({
  prompt: z.string().min(1, "Le prompt est requis"),
  systemInstruction: z.string().optional(),
  model: z.string().optional()
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Sécurité: ajout de headers HTTP de protection
  app.use(helmet({
    contentSecurityPolicy: false, // Désactivé pour le développement Vite/React
  }));

  // Limitation du nombre de requêtes pour éviter le brute force et les attaques DDoS
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window`
    message: "Trop de requêtes effectuées depuis cette IP, veuillez réessayer plus tard."
  });

  app.use(express.json({ limit: "10kb" })); // Protection contre les requêtes trop lourdes

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route for Gemini AI
  app.post("/api/gemini/generate", apiLimiter, async (req, res) => {
    try {
      // Data validation with Zod
      const validatedData = generateRequestSchema.parse(req.body);
      const { prompt, systemInstruction, model = "gemini-3-flash-preview" } = validatedData;
      
      const response = await ai.models.generateContent({
        model,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          systemInstruction: systemInstruction || "You are a professional restaurant consultant and marketing expert.",
          temperature: 0.7,
        }
      });
      
      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini Error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Données invalides", details: error.errors });
      } else {
        res.status(500).json({ error: error.message || "Erreur interne du serveur" });
      }
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
