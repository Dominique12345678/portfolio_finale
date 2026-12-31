import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { CV_PROMPT_CONTEXT, getFallbackReply, getQuickReply } from '../src/assistant.js';

// Lazy initialization of Gemini
let ai: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!ai && process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ai;
}

export default async function handler(req: any, res: any) {
  // Handle CORS & Method check
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  try {
    const { messages } = req.body || {};
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Le champ messages est obligatoire et doit être un tableau.' });
    }

    const userMessage = messages[messages.length - 1]?.text || '';
    if (!userMessage) {
      return res.status(400).json({ error: 'Message vide.' });
    }

    const quick = getQuickReply(userMessage);
    if (quick) return res.status(200).json({ text: quick });

    const client = getGeminiClient();
    if (!client) {
      // Use fallback engine if API Key is not set yet
      const reply = getFallbackReply(userMessage);
      return res.status(200).json({ text: reply });
    }

    const model = 'gemini-3.5-flash';
    const contents = messages.map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response = await client.models.generateContent({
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

    return res.status(200).json({ text: response.text || "Désolé, je n'ai pas pu formuler de réponse." });
  } catch (error: any) {
    console.error('Gemini API Error in Serverless handler:', error);
    // If anything fails with Gemini API, gracefully use the fallback response
    try {
      const { messages } = req.body || {};
      const userMessage = messages?.[messages.length - 1]?.text || '';
      const reply = getFallbackReply(userMessage);
      return res.status(200).json({ text: reply });
    } catch (innerError) {
      return res.status(200).json({ text: "Désolé, je rencontre une petite difficulté pour répondre." });
    }
  }
}
