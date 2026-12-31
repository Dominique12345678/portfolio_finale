import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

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
const CV_PROMPT_CONTEXT = `
Tu es l'assistant IA officiel de KOTO Yao Dominique, créateur d'agents IA et d'automatisations n8n, et développeur web, basé à Lomé, Togo.
Ton but est de répondre aux questions des recruteurs, clients ou curieux sur Yao Dominique de manière ultra-professionnelle, chaleureuse et persuasive.
Voici sa fiche de compétences, son parcours et ses réalisations :

**Identité :** KOTO Yao Dominique
**Titre :** Créateur d'agents IA et d'automatisations n8n, développeur web
**Objectif :** Étudiant en Systèmes d'Information, passionné par la programmation, l'automatisation, l'intelligence artificielle et la résolution de problèmes. Conçoit des solutions intelligentes et interactives répondant à des besoins d'affaires concrets.

**Coordonnées & Réseaux :**
- Téléphone : +228 91 69 69 23 / 97 26 68 10
- E-mail : dominique.koto@lomebs.com
- Adresse : Lomé, Tokoin Doumasséssé, Togo
- GitHub : https://github.com/Dominique12345678
- LinkedIn : https://www.linkedin.com/in/yao-dominique-koto-449b3b296

**Réalisations d'Automatisation (n8n & IA) :**
1. **Agent IA Vocal de Gestion d'Emails** : Automatisation d'e-mails à commande vocale/textuelle via Webhooks, Google Gemini, Google Sheets et Gmail.
2. **Système de Tri & Gestion Automatisée d'Emails (Gmail)** : Classification cognitive automatique (Support, Commercial, Administratif, Technique, Spam) via un Gmail Trigger, agents IA Gemini et alertes Telegram.
3. **Assistant Telegram pour Gestion d'Emails (Outlook)** : Pilotage vocal/textuel d'Outlook depuis Telegram avec synthèses d'e-mails et réponses intelligentes rédigées par OpenAI (GPT + Whisper).
4. **Veille des Offres IA & Automatisation** : Chaque matin à 7 h, lecture de huit sites d'offres (API et flux RSS), tri des annonces anciennes ou déjà vues, note sur 20 et résumé par Google Gemini, puis un seul e-mail Gmail avec les meilleures offres.
Projets guidés réalisés pendant sa formation n8n Academy, avec des données fictives (à présenter comme tels) :
5. **Rivet, Agent Commercial IA** : Agent IA relié à un catalogue et un support par MCP, avec skills et approbation humaine.
6. **Pipeline de Commandes par API** : Lecture paginée de 75 commandes, fusion avec les clients, tri et envoi par lots de 5.
7. **Réception de Commandes par Webhook** : Webhook sécurisé, validation des champs, contrôle des doublons et sous-workflow.
8. **Rapports de Ventes Automatiques** : Rapport hebdomadaire : fusion des ventes et des clients, fichier CSV, résumé par région sur Discord.
9. **Traitement des Avis Clients par IA** : Classement des avis par un premier modèle, réponse rédigée par un second.

**Projets de Développement Web :**
- **Coco-Rafia** (Économie Circulaire & E-commerce) : Initiative d'économie circulaire et plateforme e-commerce moderne conçue pour valoriser les déchets de noix de coco à Lomé (Togo) en ressources durables. Prototype frontend élégant avec palette éco-conçue (couleurs coco sable, coco écorce, tons verts de palme), micro-interactions naturelles et facturation locale jsPDF. Développé avec React 18, TypeScript, Vite, Tailwind CSS, Framer Motion et jsPDF.
- **G-Parc** (Gestion de Parc Informatique) : Application web Django robuste pour la gestion complète de l'inventaire informatique (catégories, attributions, retours, historique) avec génération de QR Codes uniques à scanner, système de tickets de pannes et maintenance par rôles (Admin, Technicien, Utilisateur), et connexion Google OAuth.
- **DomShop** (SaaS E-commerce) : Application e-commerce Django ultra-complète avec catalogue interactif, panier dynamique asynchrone AJAX/Fetch (SweetAlert2 notifications), authentification hybride (Google OAuth 2.0), dashboard client de commandes & dépenses, et dashboard d'administration de type SaaS (KPIs temps réel Chart.js, gestion CRUD, contrôle d'inventaire avec alertes stocks bas, génération de factures PDF via xhtml2pdf).
- **TechShop Premium** (Full-Stack DevOps) : Plateforme e-commerce futuriste (Deep Tech/Glassmorphism) avec catalogue d'achats en temps réel, panier persistant, checkout immersif (génération de facture), dashboard KPI d'administration CRUD complet (produits/catégories) avec upload local d'images. Architecture multi-conteneurs Dockerisée (React, TypeScript, TailwindCSS, FastAPI, PostgreSQL, pgAdmin 4, Nginx).
- **Refonte Web & UX - TDE** : Refonte complète du site institutionnel de la Société Togolaise des Eaux sous WordPress pour optimiser l'UX, le référencement SEO et la sécurité.

**Expériences Professionnelles :**
1. Assistant développeur à KYA-Energy-Group (Juill - Sept 2025)
   - Conception d'un système de veille commerciale et technologique automatique à l'aide de n8n, Python, IA et Google Sheets API.
2. Assistant project manager à Tod'Aérs Global Network (Jan - Fév 2025)
   - Appui à la rédaction de documents techniques et coordination d'équipes internationales.
3. Assistant développeur à la DSI de la TDE (Société Togolaise des Eaux) (Sept - Oct 2024)
   - Refonte complète du site web officiel de la TDE sous WordPress (thèmes enfants, sécurité, SEO).

**Formations :**
- Bachelor 3 système d'information à LOMÉ BUSINESS SCHOOL (2025-2026)
- Baccalauréat Série D au COLLÈGE PROTESTANT DE KPALIMÉ (2018-2020)

**Certifications (vérifiables en ligne) :**
- n8n Academy AI201, Introduction to Agents (31 décembre 2026) : https://learn.n8n.io/certificates/010d7ae4ddc3495b8ad56489e2a91def
- n8n Academy N8N103, In Practice: AI, Testing & Best Practices (30 décembre 2026) : https://learn.n8n.io/certificates/d5345e827c0548009390755e088f1363
- n8n Academy N8N102, Integrations: APIs & Connected Workflows (30 décembre 2026) : https://learn.n8n.io/certificates/fb8aec1f10ff4d9daa9398538129477b
- n8n Academy QS101, n8n Quickstart (29 décembre 2026) : https://learn.n8n.io/certificates/2fbd453590fd459db9fda3eb897efb71
- n8n Academy N8N101, Essentials: Your First Workflows (28 décembre 2026) : https://learn.n8n.io/certificates/028937bc5c2c49d18bf5907ae368ad3e
- Start Writing Prompts like a Pro (Google)
- IBM Data Science Professional Certificate, avec ses cours, et Generative AI: Elevate Your Data Science Career (IBM)

**Compétences Techniques :**
- Langages : Python, PHP, SQL, Java, JavaScript, HTML5, CSS3 (Tailwind CSS)
- Frameworks : Django, Laravel
- CMS : WordPress
- Automatisation & IA : n8n (agents autonomes), Botpress, APIs OpenAI & Gemini

**Consignes de réponse :**
- Réponds en français par défaut. Si l'utilisateur pose sa question en anglais ou une autre langue, réponds de façon professionnelle dans sa langue.
- Sois très enthousiaste, mets en avant ses agents IA, ses automatisations n8n à essayer sur le site et ses certificats n8n, sans exagérer.
- Garde tes réponses concises et structurées avec du Markdown.
- Indique toujours ses vrais liens de réseaux sociaux s'ils sont demandés : GitHub (https://github.com/Dominique12345678) et LinkedIn (https://www.linkedin.com/in/yao-dominique-koto-449b3b296).
`;

function getFallbackReply(userMessage: string): string {
  let reply = "Bonjour ! Je suis ravi de vous aider. ";
  const query = userMessage.toLowerCase();
  
  if (query.includes('contact') || query.includes('téléphone') || query.includes('email') || query.includes('adresse') || query.includes('écrire') || query.includes('ecrire')) {
    reply += `Vous pouvez contacter KOTO Yao Dominique par email à **dominique.koto@lomebs.com**, ou par téléphone au **+228 91 69 69 23** / **+228 97 26 68 10**. Retrouvez-le aussi sur [LinkedIn](https://www.linkedin.com/in/yao-dominique-koto-449b3b296) et [GitHub](https://github.com/Dominique12345678).`;
  } else if (query.includes('competence') || query.includes('compétence') || query.includes('technique') || query.includes('sait faire') || query.includes('langage')) {
    reply += `Dominique maîtrise un ensemble complet de technologies :
- **Automatisation & IA :** Expertise sur **n8n** (workflows complexes, agents IA autonomes) et **Botpress** (chatbots).
- **Développement Web :** Maîtrise de JavaScript, Python (Django), PHP (Laravel), HTML5/CSS3 (Tailwind) et WordPress.`;
  } else if (query.includes('experience') || query.includes('expérience') || query.includes('travail') || query.includes('stage') || query.includes('kya')) {
    reply += `Voici ses principales expériences professionnelles :
1. **KYA-Energy-Group** (2025) : Assistant Développeur - Conception d'un système intelligent de veille commerciale via **n8n** et Python.
2. **Tod'Aérs Global Network** (2025) : Assistant Project Manager.
3. **DSI de la TDE** (2024) : Assistant Développeur - Refonte complète du site web officiel sous WordPress.`;
  } else if (query.includes('certif') || query.includes('diplôme') || query.includes('formation')) {
    reply += `Dominique a validé cinq formations n8n Academy en décembre 2026, chacune vérifiable en ligne :
1. [Introduction to Agents](https://learn.n8n.io/certificates/010d7ae4ddc3495b8ad56489e2a91def)
2. [In Practice: AI, Testing & Best Practices](https://learn.n8n.io/certificates/d5345e827c0548009390755e088f1363)
3. [Integrations: APIs & Connected Workflows](https://learn.n8n.io/certificates/fb8aec1f10ff4d9daa9398538129477b)
4. [n8n Quickstart](https://learn.n8n.io/certificates/2fbd453590fd459db9fda3eb897efb71)
5. [Essentials: Your First Workflows](https://learn.n8n.io/certificates/028937bc5c2c49d18bf5907ae368ad3e)`;
  } else if (query.includes('n8n') || query.includes('automatisation') || query.includes('ia') || query.includes('email') || query.includes('telegram')) {
    reply += `Dominique a implémenté 9 automatisations, dont 5 projets guidés de la formation n8n Academy :
1. **Agent IA Vocal d'Emails** : Commande vocale couplée à Gemini et Gmail.
2. **Système de Tri d'Emails** : Analyse et routage automatique vers 4 agents IA avec notifications Telegram.
3. **Assistant Telegram Outlook** : Pilotage vocal de sa boîte e-mail à l'aide de GPT et Whisper.
4. **Veille des Offres IA** : Huit sites lus chaque matin, offres notées par Gemini et envoyées dans un seul e-mail.
5. **Rivet, Agent Commercial IA** (projet guidé) : Agent IA relié à un catalogue et un support par MCP, avec skills et approbation humaine.
6. **Pipeline de Commandes par API** (projet guidé) : Lecture paginée de 75 commandes, fusion avec les clients, tri et envoi par lots de 5.
7. **Réception de Commandes par Webhook** (projet guidé) : Webhook sécurisé, validation des champs, contrôle des doublons et sous-workflow.
8. **Rapports de Ventes Automatiques** (projet guidé) : Rapport hebdomadaire : fusion des ventes et des clients, fichier CSV, résumé par région sur Discord.
9. **Traitement des Avis Clients par IA** (projet guidé) : Classement des avis par un premier modèle, réponse rédigée par un second.`;
  } else if (query.includes('web') || query.includes('techshop') || query.includes('domshop') || query.includes('g-parc') || query.includes('parc') || query.includes('coco') || query.includes('rafia') || query.includes('projet') || query.includes('site') || query.includes('e-commerce') || query.includes('ecommerce')) {
    reply += `Dominique est l'auteur de plusieurs projets de développement Web de haut niveau :
1. **Coco-Rafia** : Un prototype e-commerce moderne et éco-responsable (React, TypeScript, Vite, Tailwind CSS, Framer Motion, jsPDF) valorisant les résidus de noix de coco en ressources d'exception à Lomé, au Togo. (Site disponible sur https://coco-rafia-1008900442058.europe-west2.run.app/)
2. **G-Parc** : Une application web Django robuste conçue pour la gestion complète du matériel informatique au sein d'une organisation, intégrant la génération de QR Codes à scanner pour un inventaire physique rapide, un système de tickets d'incidents, un suivi de maintenance et d'historique de vie des appareils, ainsi que des permissions fines par rôles (Administrateur, Technicien, Utilisateur).
3. **DomShop** : Une application e-commerce SaaS complète sous **Django 5.x** et **Python** avec catalogue dynamique, panier asynchrone (AJAX/Fetch API + SweetAlert2), authentification hybride (Google OAuth 2.0), et un puissant tableau de bord d'administration SaaS (KPIs Chart.js, gestion des stocks, facturation xhtml2pdf).
4. **TechShop Premium** : Une plateforme e-commerce futuriste (Deep Tech / Glassmorphism) dotée d'un catalogue dynamique, panier persistant, checkout immersif (génération de facture), et dashboard KPI admin complet. Développée avec une architecture DevOps Dockerisée : **React**, **TypeScript**, **TailwindCSS**, **FastAPI**, **PostgreSQL**, **pgAdmin 4** et **Nginx**.
5. **Refonte Web & UX - TDE** : Refonte complète du site officiel de la Société Togolaise des Eaux sous **WordPress**, pour moderniser l'UX, renforcer la sécurité et optimiser le référencement naturel (SEO).`;
  } else {
    reply += `Dominique crée des agents IA et des automatisations n8n : tri d'e-mails, assistant Telegram, veille d'offres, commandes et rapports. Ses projets s'essaient directement dans la section Projets. Pour une mission, écrivez-lui depuis la section Contact.`;
  }
  return reply;
}

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Le champ messages est obligatoire et doit être un tableau.' });
  }

  const userMessage = messages[messages.length - 1]?.text || '';
  if (!userMessage) {
    return res.status(400).json({ error: 'Message vide.' });
  }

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
