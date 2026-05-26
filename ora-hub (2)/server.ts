import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent telemetry headers per instructions
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI Chatbot features will be unavailable.");
}

// ---------------------- API Routes ----------------------

// AI Oracle Chatbot Route
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request body. 'messages' array is required." });
    }

    if (!ai) {
      return res.json({ 
        text: "I am ORA HUB's local simulation mode because the GEMINI_API_KEY environment variable is not configured. When running, I can answer Oracle DBA and SQL queries. To connect my brain fully, please add your API key in settings." 
      });
    }

    // Map roles to 'user' and 'model' as required by Gemini API
    const contents = messages.map(m => {
      const role = m.role === 'assistant' || m.role === 'model' ? 'model' : 'user';
      return {
        role,
        parts: [{ text: m.content || "" }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "You are ORA HUB AI, the world-class interactive Oracle DBA mentor and systems architecture assistant. You were created by Nagendrababu Guda, a senior Oracle architect. Your goal is to guide database learners and experts on Oracle administration, SQL and PL/SQL optimizations, RMAN Backups, ASM, Real Application Clusters (RAC), Active Data Guard synchronization, GoldenGate replica, and troubleshooting production outages like ORA-01555 and ORA-00257. Keep your explanations clear, structured, technical, and educational, providing copyable, highly optimized SQL/bash formatting with accurate explanations."
      }
    });

    return res.json({ text: response.text || "No response received." });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: error.message || "An error occurred calling Gemini." });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// ---------------------- Vite Integration ----------------------

async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    // Mount Vite dev middleware
    app.use(vite.middlewares);
    console.log("Mounted Vite middleware (Development Mode)");
  } else {
    // Serve static frontend assets in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Serving static assets from /dist (Production Mode)");
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ORA HUB server running at http://localhost:${PORT}`);
  });
}

setupServer();
