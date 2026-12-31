import { certifications, otherCertifications, personalInfo, projects } from './data.js';
import { suggestedQuestions } from './questions.js';

// Source unique de l'assistant : les chiffres, certificats et contacts viennent de data.ts.
const SITE = 'https://portfolioyaodominiquekoto.vercel.app';
const CV = SITE + personalInfo.cvUrl;
const autos = projects.filter((p) => p.category === 'automation').length;
const webs = projects.filter((p) => p.category === 'web').length;
const certs = [...certifications, ...otherCertifications];

export const CV_PROMPT_CONTEXT = `
Tu es l'assistant IA officiel de KOTO Yao Dominique, créateur d'agents IA et d'automatisations n8n, et développeur web, basé à Lomé, Togo.
Ton but est de répondre aux questions des recruteurs, clients ou curieux sur Yao Dominique de manière ultra-professionnelle, chaleureuse et persuasive.
Voici sa fiche de compétences, son parcours et ses réalisations :

**Identité :** KOTO Yao Dominique
**Titre :** Spécialiste automatisation et agents IA (n8n), développeur web
**Disponibilité :** Télétravail et freelance
**Profil :** En Master 1 Systèmes d'Information, il crée des automatisations et des agents IA qui font gagner du temps aux entreprises. Il mène un projet du début à la fin : comprendre le besoin, construire la solution, la tester et l'expliquer.

**Chiffres exacts (les mêmes que sur la page d'accueil, n'en donne jamais d'autres) :**
- ${projects.length} projets présentés sur le site : ${autos} automatisations et agents IA, ${webs} applications web.
- ${certs.length} certifications affichées sur le site : ${certifications.length} de n8n Academy et ${otherCertifications.length} de Coursera (IBM et Google), toutes vérifiables par un lien.
- Le CV cite aussi deux formations HP LIFE : Data Science & Analytics, et Gestion de la relation client (CRM). Elles ne sont pas comptées dans ce total.

**Coordonnées & Réseaux :**
- Téléphone : +228 91 69 69 23 / 97 26 68 10
- E-mail : ${personalInfo.email}
- Ville : Lomé, Togo
- Portfolio : ${SITE}
- CV à télécharger (PDF) : ${CV}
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

Autres réalisations citées dans son CV, sans démo sur le site :
- **Appels d'offres Banque mondiale** : le workflow lit les offres, repère les contacts, choisit le bon CV et prépare l'e-mail de candidature en brouillon.
- **Chatbots pour Lomé Business School et la TdE** : ils répondent aux questions sur les inscriptions, les formations et les démarches, intégrés aux sites web.

**Projets de Développement Web :**
- **Coco-Rafia** (Économie Circulaire & E-commerce) : Initiative d'économie circulaire et plateforme e-commerce moderne conçue pour valoriser les déchets de noix de coco à Lomé (Togo) en ressources durables. Prototype frontend élégant avec palette éco-conçue (couleurs coco sable, coco écorce, tons verts de palme), micro-interactions naturelles et facturation locale jsPDF. Développé avec React 18, TypeScript, Vite, Tailwind CSS, Framer Motion et jsPDF.
- **G-Parc** (Gestion de Parc Informatique) : Application web Django robuste pour la gestion complète de l'inventaire informatique (catégories, attributions, retours, historique) avec génération de QR Codes uniques à scanner, système de tickets de pannes et maintenance par rôles (Admin, Technicien, Utilisateur), et connexion Google OAuth.
- **DomShop** (SaaS E-commerce) : Application e-commerce Django ultra-complète avec catalogue interactif, panier dynamique asynchrone AJAX/Fetch (SweetAlert2 notifications), authentification hybride (Google OAuth 2.0), dashboard client de commandes & dépenses, et dashboard d'administration de type SaaS (KPIs temps réel Chart.js, gestion CRUD, contrôle d'inventaire avec alertes stocks bas, génération de factures PDF via xhtml2pdf).
- **TechShop Premium** (Full-Stack DevOps) : Plateforme e-commerce futuriste (Deep Tech/Glassmorphism) with catalogue d'achats en temps réel, panier persistant, checkout immersif (génération de facture), dashboard KPI d'administration CRUD complet (produits/catégories) avec upload local d'images. Architecture multi-conteneurs Dockerisée (React, TypeScript, TailwindCSS, FastAPI, PostgreSQL, pgAdmin 4, Nginx).
- **Refonte Web & UX - TDE** (réalisée pendant son expérience à la TdE, non comptée dans les ${webs} applications web) : Refonte complète du site institutionnel de la Société Togolaise des Eaux sous WordPress pour optimiser l'UX, le référencement SEO et la sécurité.

**Expériences Professionnelles :**
1. Assistant développeur à KYA-Energy-Group (Juill - Sept 2025)
   - Conception d'un système de veille commerciale et technologique automatique à l'aide de n8n, Python, IA et Google Sheets API.
   - Participation au système de présence et de contrôle d'accès par QR code.
2. Assistant project manager à Tod'Aérs Global Network (Jan - Fév 2025)
   - Appui à la rédaction de documents techniques et coordination d'équipes internationales.
3. Assistant développeur à la DSI de la TDE (Société Togolaise des Eaux) (Sept - Oct 2024)
   - Refonte complète du site web officiel de la TDE sous WordPress (thèmes enfants, sécurité, SEO).
   - Ajout d'un chatbot sur le site et développement de l'application Gestlab.

**Formations :**
- Master 1 Systèmes d'Information à LOMÉ BUSINESS SCHOOL (2026-2027, en cours)
- Bachelor 3 Systèmes d'Information à LOMÉ BUSINESS SCHOOL (2025-2026)
- Baccalauréat Série D au COLLÈGE PROTESTANT DE KPALIMÉ (2018-2020)

**Certifications (vérifiables en ligne) :**
${certs.map((c) => `- ${c.title} (${c.issuer}, ${c.date}) : ${c.credentialUrl}`).join('\n')}

**Compétences Techniques :**
- n8n : AI Agent (outils, mémoire, serveurs MCP), Text Classifier, HTTP Request, Webhook, Schedule Trigger, Code (JavaScript), sous-workflows, Data Tables, workflows d'erreur, validation humaine
- LLM et IA : Gemini, OpenAI, Groq, DeepSeek, Claude ; prompt engineering, classification, extraction en JSON, notions de RAG ; ElevenLabs
- API et intégrations : REST, JSON, OAuth 2.0, webhooks ; Gmail, Google Sheets, Google Drive, Telegram, Zoho Mail, WhatsApp
- Chatbots : Botpress, intégration web en HTML et WordPress
- Données : Python, SQL, MySQL, Supabase (PostgreSQL), Excel, Power BI
- Développement : JavaScript, PHP, Java, HTML5/CSS3, Django, Laravel, WordPress, Elementor
- Outils : Git, GitHub, Vercel, Microsoft Office

**Langues :** français (excellent), anglais (intermédiaire)
**Qualités :** apprentissage rapide, adaptabilité, créativité, assiduité, esprit d'analyse, autonomie
**Centres d'intérêt :** basket-ball, jeux vidéo, anime, musique

**Consignes de réponse :**
- Réponds en français par défaut. Si l'utilisateur pose sa question en anglais ou une autre langue, réponds de façon professionnelle dans sa langue.
- Sois très enthousiaste, mets en avant ses agents IA, ses automatisations n8n à essayer sur le site et ses certificats n8n, sans exagérer.
- Garde tes réponses concises. Mise en forme permise : **gras**, listes avec des tirets et liens [texte](adresse). Pas de titres, pas de tableaux, pas d'émojis.
- N'invente rien : si une information manque ici, dis-le et propose de contacter Dominique.
- Si on demande son CV, donne le lien ${CV}.
- Indique toujours ses vrais liens de réseaux sociaux s'ils sont demandés : GitHub (https://github.com/Dominique12345678) et LinkedIn (https://www.linkedin.com/in/yao-dominique-koto-449b3b296).
`;

/** Réponse immédiate aux questions proposées, sinon null. */
export const getQuickReply = (message: string) =>
  suggestedQuestions.includes(message.trim()) ? getFallbackReply(message) : null;

export function getFallbackReply(userMessage: string): string {
  let reply = '';
  const query = userMessage.toLowerCase();
  
  if (/combien|nombre/.test(query)) {
    reply += `Le portfolio présente **${projects.length} projets** : ${autos} automatisations et agents IA, et ${webs} applications web. Il affiche aussi **${certs.length} certifications** vérifiables : ${certifications.length} de n8n Academy et ${otherCertifications.length} de Coursera (IBM et Google).`;
  } else if (/\bcv\b|curriculum/.test(query)) {
    reply += `Voici le [CV de Dominique](${CV}), au format PDF. Il est spécialiste en automatisation et agents IA, disponible en télétravail et en freelance.`;
  } else if (query.includes('contact') || query.includes('téléphone') || query.includes('email') || query.includes('adresse') || query.includes('écrire') || query.includes('ecrire')) {
    reply += `Vous pouvez contacter KOTO Yao Dominique par email à **${personalInfo.email}**, ou par téléphone au **+228 91 69 69 23** / **+228 97 26 68 10**. Retrouvez-le aussi sur [LinkedIn](https://www.linkedin.com/in/yao-dominique-koto-449b3b296) et [GitHub](https://github.com/Dominique12345678).`;
  } else if (query.includes('competence') || query.includes('compétence') || query.includes('technique') || query.includes('sait faire') || query.includes('langage')) {
    reply += `Dominique maîtrise un ensemble complet de technologies :
- **Automatisation :** n8n (agents IA, serveurs MCP, webhooks, sous-workflows, validation humaine) et Botpress pour les chatbots.
- **IA :** Gemini, OpenAI, Groq, DeepSeek et Claude.
- **Données :** Python, SQL, Supabase, Excel et Power BI.
- **Développement Web :** Maîtrise de JavaScript, Python (Django), PHP (Laravel), HTML5/CSS3 (Tailwind) et WordPress.`;
  } else if (query.includes('experience') || query.includes('expérience') || query.includes('travail') || query.includes('stage') || query.includes('kya')) {
    reply += `Voici ses principales expériences professionnelles :
1. **KYA-Energy-Group** (2025) : Assistant Développeur - Conception d'un système intelligent de veille commerciale via **n8n** et Python.
2. **Tod'Aérs Global Network** (2025) : Assistant Project Manager.
3. **DSI de la TDE** (2024) : Assistant Développeur - Refonte complète du site web officiel sous WordPress.`;
  } else if (query.includes('certif') || query.includes('diplôme') || query.includes('formation')) {
    const line = (c: (typeof certs)[number]) => `- [${c.title}](${c.credentialUrl}), ${c.issuer}`;
    reply += `Dominique a **${certs.length} certifications** vérifiables en ligne, dont ${certifications.length} de n8n Academy :
${certifications.map(line).join('\n')}

Les ${otherCertifications.length} autres viennent d'IBM et de Google, dont :
${otherCertifications.slice(0, 3).map(line).join('\n')}

Il est en Master 1 Systèmes d'Information à Lomé Business School.`;
  } else if (query.includes('n8n') || query.includes('automatisation') || query.includes('ia') || query.includes('email') || query.includes('telegram')) {
    reply += `Dominique présente ${autos} automatisations, dont 5 projets guidés de la formation n8n Academy :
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
