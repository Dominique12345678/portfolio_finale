import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';
import { CV_PROMPT_CONTEXT, getFallbackReply, getQuickReply } from './src/assistant.js';

// Load environment variables
dotenv.config();

// Resolve paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Setup middlewares
app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY is not defined. The AI Chatbot will run in simulation mode.");
}

// 1. API: Send contact message
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Veuillez remplir tous les champs obligatoires (nom, email, message).' });
  }

  // Simulate contact submission (or log details)
  console.log(`[CONTACT RECEIVED] Nom: ${name} | Email: ${email} | Sujet: ${subject || 'Aucun'} | Message: ${message}`);

  // We return a mock successful response confirming receipt
  return res.json({
    success: true,
    message: `Merci ${name}, votre message a bien été envoyé ! Yao Dominique vous répondra dans les plus brefs délais à l'adresse ${email}.`
  });
});

// 2. API: Chat with KOTO Yao Dominique's AI Assistant

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Le champ messages est obligatoire et doit être un tableau.' });
  }

  const userMessage = messages[messages.length - 1]?.text || '';
  if (!userMessage) {
    return res.status(400).json({ error: 'Message vide.' });
  }

  const quick = getQuickReply(userMessage);
  if (quick) return res.json({ text: quick });

  // Fallback if Gemini client is not initialized
  if (!ai) {
    const reply = getFallbackReply(userMessage);
    return res.json({ text: reply });
  }

  try {
    // Format conversation history for Gemini API using standard model chat structure
    // Let's create a conversational generation call with systemInstruction
    const model = 'gemini-3.5-flash';
    
    // Prepare contents
    // Let's map messages to parts
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: CV_PROMPT_CONTEXT,
        temperature: 0.7,
        // Réflexion courte, et réponse de secours si Gemini dépasse 10 secondes.
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        abortSignal: AbortSignal.timeout(10000),
      }
    });

    return res.json({ text: response.text || "Désolé, je n'ai pas pu formuler de réponse." });
  } catch (error: any) {
    console.error('Gemini API Error, falling back to simulated engine:', error);
    // Graceful fallback to local simulation instead of throwing a 500
    const reply = getFallbackReply(userMessage);
    return res.json({ text: reply });
  }
});

// Vite Middleware for Development / static server for Production
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  start();
}

export default app;
