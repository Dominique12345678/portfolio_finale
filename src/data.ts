import { Project, Experience, Certification, Education, Service } from './types';

export const personalInfo = {
  name: 'KOTO Yao Dominique',
  title: 'Développeur Web & Spécialiste No-Code / IA',
  bio: "Étudiant en Systèmes d'Information, je suis animé par une forte passion pour la programmation, l'automatisation, l'intelligence artificielle et la résolution de problèmes. Je prends plaisir à concevoir des solutions performantes et à développer des outils intelligents répondant à des besoins concrets.",
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=300&h=300&q=80', // Beautiful high-quality placeholder for a professional profile
  phone: '+228 91 69 69 23 / 97 26 68 10',
  email: 'dominique.koto@lomebs.com',
  address: 'Lomé, Tokoin Doumasséssé, Togo',
  linkedin: 'https://www.linkedin.com/in/yao-dominique-koto-449b3b296',
  github: 'https://github.com/Dominique12345678',
  cvUrl: '#', // Handled via visual browser preview or download
};

export const experiences: Experience[] = [
  {
    id: 'exp1',
    role: 'Assistant Développeur',
    company: 'KYA-Energy-Group',
    period: 'Juillet - Septembre 2025',
    description: [
      "Conception et déploiement d'un système de veille commerciale et technologique automatique.",
      "Intégration d'agents d'automatisation n8n et de scripts Python pour collecter, analyser et synthétiser des opportunités d'affaires.",
      "Mise en place de notifications automatiques structurées par email et sur les canaux internes pour les équipes commerciales."
    ],
    skills: ['n8n', 'Python', 'Intelligence Artificielle', 'Google Sheets API', 'Automatisation']
  },
  {
    id: 'exp2',
    role: 'Assistant Project Manager',
    company: "Tod'Aérs Global Network",
    period: 'Janvier - Février 2025',
    description: [
      "Appui à la rédaction de documents de travail techniques et stratégiques.",
      "Préparation, structuration et coordination de réunions d'équipe internationales.",
      "Utilisation d'outils collaboratifs pour assurer le suivi des livrables et la gestion du temps."
    ],
    skills: ['Gestion de Projet', 'Communication technique', 'Coordination', 'Outils Collaboratifs']
  },
  {
    id: 'exp3',
    role: 'Assistant Développeur à la DSI',
    company: 'TDE (Société Togolaise des Eaux)',
    period: 'Septembre - Octobre 2024',
    description: [
      "Refonte complète du site web officiel de la TDE sous WordPress.",
      "Restructuration de l'architecture de l'information et optimisation de l'expérience utilisateur (UX/UI).",
      "Développement de thèmes enfants personnalisés, configuration de plugins de sécurité et optimisation du SEO technique."
    ],
    skills: ['WordPress', 'PHP', 'HTML5 & CSS3', 'JavaScript', 'SEO technique', 'MySQL']
  }
];

export const education: Education[] = [
  {
    id: 'edu1',
    degree: "Bachelor 3 - Systèmes d'Information",
    school: 'LOMÉ BUSINESS SCHOOL',
    period: '2025 - 2026',
    details: "Formation avancée axée sur la gestion des infrastructures informatiques, la conception de bases de données relationnelles, la programmation d'applications d'entreprise, l'analyse décisionnelle et la gouvernance IT."
  },
  {
    id: 'edu2',
    degree: 'Baccalauréat Série D',
    school: 'COLLÈGE PROTESTANT DE KPALIMÉ',
    period: '2018 - 2020',
    details: 'Spécialité Mathématiques, Sciences Physiques et Sciences de la Vie et de la Terre.'
  }
];

export const certifications: Certification[] = [
  {
    id: 'ibm-ds-prof',
    title: 'IBM Data Science Professional Certificate',
    issuer: 'IBM',
    date: '2024',
    image: '/images/IBM Data Science Professional Certificate.png',
    credentialUrl: '#'
  },
  {
    id: 'applied-ds-capstone',
    title: 'Applied Data Science Capstone',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Applied Data Science Capstone.png',
    credentialUrl: '#'
  },
  {
    id: 'ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Machine Learning with Python.png',
    credentialUrl: '#'
  },
  {
    id: 'data-viz-python',
    title: 'Data Visualization with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Visualization with Python.png',
    credentialUrl: '#'
  },
  {
    id: 'data-analysis-python',
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Analysis with Python.png',
    credentialUrl: '#'
  },
  {
    id: 'db-sql-python',
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Databases and SQL for Data Science with Python.png',
    credentialUrl: '#'
  },
  {
    id: 'python-project-ds',
    title: 'Python Project for Data Science',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Python Project for Data Science.png',
    credentialUrl: '#'
  },
  {
    id: 'python-ds-ai',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Python for Data Science, AI & Development.png',
    credentialUrl: '#'
  },
  {
    id: 'ds-methodology',
    title: 'Data Science Methodology',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Science Methodology.png',
    credentialUrl: '#'
  },
  {
    id: 'tools-ds',
    title: 'Tools for Data Science',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Tools for Data Science.jpg',
    credentialUrl: '#'
  },
  {
    id: 'what-is-ds',
    title: 'What is Data Science?',
    issuer: 'IBM',
    date: '2024',
    image: '/images/What is Data Science.jpg',
    credentialUrl: '#'
  },
  {
    id: 'gen-ai-elevate-ds',
    title: 'Generative AI: Elevate Your Data Science Career',
    issuer: 'IBM',
    date: '2024',
    image: '/images/GenerativeAIElevateYourDataScienceCareer.jpg',
    credentialUrl: '#'
  },
  {
    id: 'ds-career-guide',
    title: 'Data Scientist Career Guide and Interview Preparation',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Scientist Career Guide and Interview Preparation.png',
    credentialUrl: '#'
  },
  {
    id: 'writing-prompts-pro',
    title: 'Start Writing Prompts like a Pro',
    issuer: 'Vanderbilt University',
    date: '2024',
    image: '/images/Start Writing Prompts like a Pro.png',
    credentialUrl: '#'
  }
];

export const projects: Project[] = [
  // --- AUTOMATIONS ---
  {
    id: 'auto1',
    title: "Agent IA Vocal de Gestion d'Emails",
    category: 'automation',
    description: "Envoi d'emails automatisé piloté par commande vocale ou textuelle. Dites à votre assistant qui contacter — il trouve, rédige et envoie.",
    longDescription: "Ce workflow déploie un agent IA intelligent capable de recevoir une instruction en language naturel, de rechercher automatiquement les coordonnées du destinataire et d'envoyer un email personnalisé, sans aucune intervention manuelle.",
    image: '/images/projet1.png',
    technologies: ['n8n', 'Google Gemini', 'Google Sheets', 'Gmail', 'Webhook'],
    difficulty: "Identification précise des destinataires cibles et transcription robuste de commandes vocales floues.",
    solution: "Mise en œuvre d'un Webhook connecté à un LLM Gemini pour analyser la commande, requêter un Google Sheets de contacts, puis formater et envoyer l'e-mail avec un accusé de réception instantané.",
    steps: [
      "Déclenchement & Analyse : L'agent est activé via un Webhook. Le modèle Gemini analyse la requête pour identifier le destinataire visé.",
      "Recherche & Action : L'agent interroge dynamiquement un fichier Google Sheets pour récupérer les coordonnées, puis rédige et envoie un email personnalisé via Gmail.",
      "Confirmation : Un rapport d'exécution est renvoyé instantanément à l'utilisateur via le nœud Respond to Webhook."
    ],
    impacts: [
      "Zéro effort manuel : plus besoin de chercher une adresse email ou de rédiger un message répétitif.",
      "Réactivité accrue : les communications sont envoyées en quelques secondes, 24h/24.",
      "Réduction des erreurs humaines (mauvais destinataire, oubli d'envoi).",
      "Scalabilité : gère des centaines de contacts stockés dans Google Sheets sans adaptation.",
      "Idéal pour : suivi commercial, relances clients, notifications internes automatiques."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto2',
    title: "Système de Tri & Gestion Automatisée d'Emails",
    category: 'automation',
    description: "Centre de gestion autonome pour boîte de réception Gmail. Chaque email reçu est analysé, classifié et traité par le bon agent IA.",
    longDescription: "Ce workflow transforme une boîte Gmail en un centre de traitement intelligent. Il ne se contente pas de répondre — il catégorise chaque email entrant et le route vers un agent spécialisé, qui agit en conséquence sur plusieurs canaux.",
    image: '/images/projet2.png',
    technologies: ['n8n', 'Google Gemini', 'Gmail', 'Telegram', 'Auto-fixing Output Parser'],
    difficulty: "Classification fiable des messages et extraction structurée sans hallucinations.",
    solution: "Déploiement d'un Gmail Trigger couplé à un parseur de sortie auto-correcteur pour router les messages vers 4 branches spécialisées d'agents IA (Support, Ventes, Admin, Technique), avec envoi d'alertes Telegram instantanées.",
    steps: [
      "Détection & Classification : Un Gmail Trigger surveille la boîte en permanence. L'agent classificateur (Gemini) détermine la nature de chaque email : demande commerciale, service client, comptabilité ou spam.",
      "Routage intelligent : L'flux se divise en 4 branches spécialisées — Support/Client, Ventes/Commercial, Administratif/RH, Technique — chacune pilotée par un agent IA dédié.",
      "Actions multi-canal : Chaque agent rédige une réponse contextuelle, envoie des alertes Telegram en temps réel, et structure les données extraites via un parseur automatique."
    ],
    impacts: [
      "✓ Traitement instantané de chaque email entrant, même en dehors des heures de bureau.",
      "✓ Aucun email ne passe entre les mailles : classification exhaustive avec IA Gemini.",
      "✓ Réponses contextuelles adaptées à chaque département (commercial, RH, support...).",
      "✓ Notifications Telegram temps réel pour informer l'équipe sans accès à la boîte mail.",
      "✓ Données structurées et propres grâce au parser automatique — prêtes pour reporting.",
      "✓ Idéal pour : PME, e-commerce, startups avec fort volume d'emails entrants."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto3',
    title: "Assistant Telegram pour Gestion d'Emails (Outlook)",
    category: 'automation',
    description: "Pilotez votre boîte Outlook depuis Telegram, en texte ou en audio. Un véritable assistant mail dans votre poche — vocal, rapide, intelligent.",
    longDescription: "Ce workflow connecte une boîte Microsoft Outlook à un bot Telegram intelligent. L'utilisateur reçoit des résumés automatiques de ses emails, peut répondre en texte ou en message vocal, et délègue toute l'exécution à l'IA — comme avoir un assistant personnel disponible en permanence.",
    image: '/images/projet3.jfif',
    technologies: ['n8n', 'Microsoft Outlook', 'Telegram Bot API', 'OpenAI (GPT + Whisper)'],
    difficulty: "Transcription précise des messages vocaux mobiles et intégration sécurisée avec Outlook.",
    solution: "Utilisation d'OpenAI Whisper pour décoder les messages vocaux Telegram et de modèles GPT pour résumer et rédiger des e-mails Outlook professionnels directement en arrière-plan.",
    steps: [
      "Résumés automatiques des nouveaux emails directement dans Telegram.",
      "Réponses en texte ou en message audio transcrit par OpenAI (Whisper).",
      "L'IA rédige, formate et envoie le mail dans Outlook sans action supplémentaire.",
      "Interface unifiée et centralisée : tout se gère depuis Telegram."
    ],
    impacts: [
      "✓ Gain de temps massif : gérer ses emails sans ouvrir Outlook ni son ordinateur.",
      "✓ Accessibilité maximale : répondre à un email urgent depuis son téléphone en 10 secondes.",
      "✓ Transcription vocale (Whisper) : dicter une réponse en déplacement ou en réunion.",
      "✓ Concentration préservée : les résumés remplacent la lecture complète des emails.",
      "✓ Idéal pour : dirigeants, commerciaux terrain, managers à forte mobilité."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto4',
    title: "Veille Commerciale Automatisée",
    category: 'automation',
    description: "Système de veille IA avec remontée d'informations multi-sources. Soyez informé en temps réel des signaux commerciaux qui comptent.",
    longDescription: "Ce workflow automatise la surveillance continue de sources d'informations stratégiques (emails, actualités, signaux marché) et centralise les insights pertinents via un agent IA. Les données sont collectées, analysées et diffusées sur Telegram selon un déclencheur planifié, sans intervention humaine.",
    image: '/images/projet4.png',
    technologies: ['n8n', 'Telegram', 'OpenAI (GPT + Whisper)', 'Mémoire Simple', 'Scheduler'],
    difficulty: "Tri et mémorisation du contexte d'affaires parmi un flux de données brutes et hétérogènes.",
    solution: "Mise en œuvre d'un ordonnanceur planifié extrayant et synthétisant des conversations audio ou textuelles, stockées dans une mémoire permanente pour un envoi de rapport structuré via Telegram.",
    steps: [
      "Déclenchement planifié : Un scheduler automatique (Déclencheur de planification) active le workflow à intervalles définis.",
      "Collecte & Traitement : L'agent récupère les données depuis Telegram et d'autres sources, transcrit les messages audio via OpenAI, et mémorise le contexte avec une mémoire simple.",
      "Analyse & Diffusion : L'agent IA synthétise les informations et envoie un rapport structuré via Telegram pour une prise de décision rapide."
    ],
    impacts: [
      "✓ Veille continue sans effort : les signaux stratégiques arrivent directement, sans recherche manuelle.",
      "✓ Réactivité commerciale : identifier et saisir les opportunités avant les concurrents.",
      "✓ Synthèse IA : l'information brute est transformée en insights actionnables.",
      "✓ Mémoire contextuelle : l'agent apprend et améliore la pertinence des informations remontées.",
      "✓ Idéal pour : équipes commerciales, directeurs marketing, entrepreneurs, investisseurs."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },

  // --- POWER BI PROJECTS ---
  {
    id: 'pbi1',
    title: "Power BI Dashboard - Challenge Novembre",
    category: 'powerbi',
    description: "Tableau de bord décisionnel interactif développé dans le cadre du Challenge de Novembre, offrant une analyse holistique d'indicateurs de performance.",
    image: 'https://images.unsplash.com/photo-1543286386-7a39e2d97dbc?fit=crop&w=600&h=400&q=80',
    technologies: ['Power BI', 'DAX', 'Power Query', 'Modélisation en Étoile'],
    difficulty: "Structuration de tables de données brutes complexes et création de mesures DAX de Time Intelligence.",
    solution: "Mise au point d'un modèle de données optimisé et de visualisations interactives facilitant l'aide à la décision stratégique.",
    featured: true,
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=65457f6b-a2ce-4b6b-93d0-97f3fdba8fa9&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659',
    demo: 'https://app.powerbi.com/reportEmbed?reportId=65457f6b-a2ce-4b6b-93d0-97f3fdba8fa9&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659'
  },
  {
    id: 'pbi2',
    title: "Power BI Dashboard - Challenge Septembre",
    category: 'powerbi',
    description: "Visualisation avancée de données pour le Challenge de Septembre, axée sur l'analyse comparative et l'exploration interactive.",
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=600&h=400&q=80',
    technologies: ['Power BI', 'DAX', 'Modélisation ETL', 'Data Viz'],
    difficulty: "Croisement de plusieurs fichiers plats et gestion d'une granularité temporelle variable.",
    solution: "Normalisation via Power Query et conception de graphiques épurés facilitant la détection instantanée de tendances.",
    featured: true,
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=bd5d80c3-23a1-4e37-91e6-bfa511a0a935&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659',
    demo: 'https://app.powerbi.com/reportEmbed?reportId=bd5d80c3-23a1-4e37-91e6-bfa511a0a935&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659'
  },
  {
    id: 'pbi3',
    title: "Power BI Dashboard - Devoir Académique",
    category: 'powerbi',
    description: "Rapport d'analyse de performance décisionnelle élaboré dans un cadre académique structuré avec analyses sectorielles.",
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=600&h=400&q=80',
    technologies: ['Power BI', 'ETL', 'DAX Avancé', 'Analyse Statistique'],
    difficulty: "Intégration de critères métiers spécifiques et contraintes de rigueur analytique.",
    solution: "Élaboration de calculs DAX imbriqués pour simuler différents scénarios de croissance et présenter des conclusions claires.",
    featured: false,
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=186a5280-f468-473d-82dd-910b9d23f88d&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659',
    demo: 'https://app.powerbi.com/reportEmbed?reportId=186a5280-f468-473d-82dd-910b9d23f88d&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659'
  },
  {
    id: 'pbi4',
    title: "Power BI Dashboard - Dominique Portfolio",
    category: 'powerbi',
    description: "Tableau de bord analytique personnel synthétisant des indicateurs de gestion globale et d'évaluation opérationnelle.",
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?fit=crop&w=600&h=400&q=80',
    technologies: ['Power BI', 'Dax Studio', 'Power Query Online'],
    difficulty: "Présenter de manière lisible des jeux de données denses et multidimensionnels.",
    solution: "Utilisation de filtres dynamiques synchronisés et d'une palette de couleurs professionnelle respectant les standards UX/UI.",
    featured: false,
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=9003098b-be19-4e9f-8666-0c31302ddfe9&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659',
    demo: 'https://app.powerbi.com/reportEmbed?reportId=9003098b-be19-4e9f-8666-0c31302ddfe9&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659'
  },
  {
    id: 'pbi5',
    title: "Power BI Dashboard - Finance & KPIs",
    category: 'powerbi',
    description: "Analyse financière rigoureuse des revenus, coûts, marges et flux de trésorerie avec des indicateurs visuels d'alerte.",
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?fit=crop&w=600&h=400&q=80',
    technologies: ['Power BI', 'DAX Financier', 'Modèle de données en Flocon'],
    difficulty: "Modélisation de structures financières complexes et de bilans comptables.",
    solution: "Création d'indicateurs de performance clés (KPIs) avec alertes de couleur dynamiques basées sur l'atteinte d'objectifs mensuels.",
    featured: true,
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=bd9054b9-c6a2-4ddc-b72c-052b507b9048&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659',
    demo: 'https://app.powerbi.com/reportEmbed?reportId=bd9054b9-c6a2-4ddc-b72c-052b507b9048&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659'
  },

  // --- WEB PROJECTS ---
  {
    id: 'web5',
    title: 'Coco-Rafia',
    category: 'web',
    description: "Initiative d'économie circulaire et plateforme e-commerce moderne conçue pour valoriser les déchets de noix de coco à Lomé, au Togo (prototype frontend).",
    longDescription: "Coco-Rafia est une initiative d'économie circulaire et une plateforme e-commerce moderne conçue pour valoriser les déchets de noix de coco à Lomé, au Togo. À Lomé, des milliers de noix de coco sont consommées quotidiennement pour leur eau fraîche, laissant derrière elles des montagnes de coques fibreuses encombrant les rues et bouchant les réseaux d'assainissement urbains. Coco-Rafia résout ce défi environnemental en transformant ces résidus en ressources durables d'exception.",
    image: '/images/coco-rafia.jpg',
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide-React', 'jsPDF'],
    difficulty: "Création d'un design écologique et immersif inspiré de la nature (couleurs coco sable, coco écorce, tons verts de palme), de micro-interactions élégantes et d'une facture locale dynamique au format PDF.",
    solution: "Utilisation de React 18 avec TypeScript et Vite pour une robustesse applicative, intégration de Framer Motion pour des animations naturelles et fluides, et intégration de jsPDF pour l'impression locale de reçus de commande.",
    steps: [
      "Sensibilisation & Valorisation : Présentation du concept et sensibilisation à la problématique environnementale des déchets de coco à Lomé en s'appuyant sur l'économie circulaire.",
      "Catalogue Éco-responsable : Découverte des produits durables transformés à partir de coques fibreuses (objets d'artisanat, charbon actif, terreau de coco).",
      "Facturation Locale : Intégration de jsPDF pour générer et télécharger instantanément des reçus et factures d'achat directement dans le navigateur.",
      "Design Nature & Fluide : Palette inspirée de la nature (tons de sable, écorce, vert palme) animée avec Framer Motion pour une immersion totale."
    ],
    impacts: [
      "✓ Réduction des déchets urbains : Valorisation des coques fibreuses qui encombrent d'ordinaire les rues et égouts de Lomé.",
      "✓ Économie Circulaire Locale : Création de valeur ajoutée à partir de déchets en mobilisant l'artisanat et l'industrie verte togolaise.",
      "✓ Zéro Dépendance Serveur : Prototype frontend ultra-rapide et autonome avec génération de factures PDF côté client.",
      "✓ Design Inspirant & Vert : Sensibilisation des utilisateurs grâce à une identité de marque forte et une esthétique éco-conçue."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678/coco-rafia',
    demo: 'https://coco-rafia-1008900442058.europe-west2.run.app/'
  },
  {
    id: 'web4',
    title: 'G-Parc : Gestion de Parc Informatique',
    category: 'web',
    description: "Application web robuste et intuitive conçue pour la gestion complète du matériel informatique au sein d'une organisation, avec rôles utilisateurs et QR codes.",
    longDescription: "G-Parc est une application web robuste et intuitive conçue pour la gestion complète du matériel informatique au sein d'une organisation. Développée avec Django, elle offre une interface moderne, sécurisée et adaptée à différents rôles utilisateurs (Administrateur, Technicien IT, Utilisateur Standard).",
    image: '/images/g-parc.jpg',
    technologies: ['Django', 'Python', 'Bootstrap 5', 'PostgreSQL', 'QR Code', 'Google OAuth 2.0'],
    difficulty: "Mise en place d'une gestion de permissions avancée par rôles, génération de QR Codes uniques à la volée pour l'inventaire physique et historisation fine du cycle de vie de chaque équipement.",
    solution: "Utilisation du framework Django couplé à une base PostgreSQL, intégration d'un générateur de QR Codes côté serveur pour identifier chaque appareil de manière unique, et modélisation d'un système d'historique et de ticketing de maintenance performant.",
    steps: [
      "Gestion des Rôles & Accès : Espaces dédiés pour Administrateur (contrôle total), Technicien IT (maintenance et tickets) et Utilisateur Standard (demande de tickets et consultation du matériel assigné), avec support Google OAuth.",
      "Inventaire & QR Codes : Suivi complet par catégories de matériel. Chaque équipement génère automatiquement son QR Code unique pour un inventaire physique rapide, accompagné d'un historique d'attribution ou retour.",
      "Maintenance & Incidents : Processus de ticketing complet permettant aux utilisateurs de signaler un dysfonctionnement, et aux techniciens de prendre en charge le ticket, d'ajouter des rapports et de suivre les coûts de réparation."
    ],
    impacts: [
      "✓ Traçabilité absolue : Suivi en temps réel de l'état, de l'emplacement et de l'utilisateur de chaque équipement informatique.",
      "✓ Gestion d'inventaire accélérée : Scan de QR Codes pour consulter ou modifier l'état d'un appareil à l'instant T.",
      "✓ Résolution d'incidents simplifiée : Flux de travail de ticketing fluide réduisant drastiquement le temps d'arrêt des machines.",
      "✓ Centralisation des coûts de maintenance : Suivi rigoureux des dépenses associées aux réparations et renouvellements de matériel."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678/gestion_parc_informatique_django',
    demo: '#'
  },
  {
    id: 'web3',
    title: 'DomShop',
    category: 'web',
    description: "Application web e-commerce complète, développée avec Django, offrant une expérience utilisateur fluide et une interface d'administration puissante de type SaaS.",
    longDescription: "DomShop est une application web e-commerce complète, développée avec Django, offrant une expérience utilisateur fluide et une interface d'administration puissante de type SaaS.",
    image: '/images/domshop.jpg',
    technologies: ['Django', 'Python', 'Bootstrap 5', 'JavaScript', 'Chart.js', 'xhtml2pdf', 'django-allauth', 'SweetAlert2'],
    difficulty: "Gestion fluide d'un panier asynchrone sans rechargement de page via AJAX, sécurisation d'un système d'authentification hybride et génération dynamique de factures au format PDF.",
    solution: "Mise en œuvre du framework Django couplé à des requêtes asynchrones Fetch API côté frontend, de la bibliothèque xhtml2pdf pour la conversion de templates HTML en documents PDF, et d'intégrations graphiques dynamiques avec Chart.js.",
    steps: [
      "Espace Client : Page d'accueil dynamique avec arrière-plan vidéo en HERO, catalogue interactif avec filtrage multi-catégories et barre de recherche instantanée.",
      "Panier Intelligent : Gestion de panier dynamique via requêtes AJAX asynchrones (sans rafraîchissement) combinée à des notifications Toast interactives (SweetAlert2).",
      "Authentification Hybride & Dashboard : Connexion classique par mot de passe et intégration Google OAuth 2.0 via django-allauth, avec dashboard client d'historique de commandes et dépenses.",
      "Dashboard SaaS Admin : Analytics en temps réel visualisant les revenus et ventes à l'aide de Chart.js, gestion CRUD complète des produits/catégories, contrôle d'inventaire avec alertes de stocks bas, et génération/consultation de factures PDF."
    ],
    impacts: [
      "✓ Expérience utilisateur fluide : Amélioration de l'engagement client grâce aux intéractions de panier AJAX réactives.",
      "✓ Pilotage d'activité centralisé : Un véritable back-office SaaS permettant aux administrateurs de suivre les KPI clés d'un seul coup d'œil.",
      "✓ Sécurisation optimale : Authentification moderne facilitant la conversion client via Google Sign-In.",
      "✓ Facturation professionnelle : Automatisation complète du cycle de facturation au format PDF téléchargeable."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678/domshop',
    demo: '#'
  },
  {
    id: 'web2',
    title: 'TechShop Premium',
    category: 'web',
    description: "Plateforme d'e-commerce moderne conçue avec une architecture robuste, une interface futuriste Deep Tech (Deep Tech / Glassmorphism) et des pratiques DevOps de pointe.",
    longDescription: "Bienvenue dans TechShop Premium, une plateforme d'e-commerce moderne conçue avec une architecture robuste et des pratiques DevOps de pointe. Ce projet propose un catalogue d'achat complet couplé à un back-office d'administration puissant, le tout reposant sur une stack Full-Stack conteneurisée sous Docker.",
    image: '/images/techshop.jpg',
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
    difficulty: "Mise en place d'une architecture multi-conteneurs Dockerisée sécurisée et synchronisation en temps réel des données du catalogue et du tableau de bord administratif.",
    solution: "Développement d'un frontend réactif servi par Nginx, connecté à une API REST ultra-rapide développée sous FastAPI avec une base de données PostgreSQL, le tout orchestré par Docker Compose.",
    steps: [
      "Boutique Client : Interface Deep Tech futuriste avec effets de lueur et glassmorphism, catalogue dynamique (recherche et filtrage en temps réel), panier persistant, authentification classique/Google et checkout immersif avec génération de facture simulée.",
      "Administration & CRUD : Dashboard KPI complet visualisant les ventes, revenus et statistiques d'utilisateurs, gestion CRUD totale sur les produits et catégories avec support du Drag & Drop local pour l'upload d'images.",
      "Architecture Multi-Conteneurs : Stack conteneurisée comprenant un frontend React, un backend FastAPI, une base de données PostgreSQL, pgAdmin 4 pour l'administration DB et Nginx agissant comme serveur statique et reverse proxy."
    ],
    impacts: [
      "✓ Design immersif de haute facture : UI sombre futuriste captivante avec animations et effets de profondeur.",
      "✓ Pilotage décisionnel en temps réel : Dashboard d'administration permettant de suivre instantanément les indicateurs clés de performance.",
      "✓ Infrastructure robuste & DevOps : Architecture Dockerisée facilitant l'intégration, la livraison continue et la scalabilité du système.",
      "✓ Expérience utilisateur fluide : Catalogue performant et panier persistant limitant la friction d'achat."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678/Techshop',
    demo: '#'
  },
  {
    id: 'web1',
    title: 'Refonte Web & UX - Société Togolaise des Eaux',
    category: 'web',
    description: "Une refonte complète du site internet institutionnel visant à simplifier l'accès aux démarches en ligne des abonnés, moderniser l'identité visuelle et optimiser le temps de réponse global.",
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?fit=crop&w=600&h=400&q=80',
    technologies: ['WordPress', 'PHP', 'JavaScript', 'CSS3 / Tailwind', 'SQL'],
    difficulty: "Conserver l'intégralité du trafic de recherche organique (SEO) et gérer une base de données de contenus anciens volumineuse et désordonnée.",
    solution: "Mappage complet des URLs pour des redirections 301, nettoyage des tables de la base de données WordPress et développement d'un thème fluide optimisé pour le mobile.",
    featured: true,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  }
];

export const services: Service[] = [
  {
    id: 'srv1',
    title: 'Développement Web Moderne',
    description: 'Conception et développement de sites vitrines, portails et applications web rapides, esthétiques, réactifs et optimisés pour le référencement.',
    iconName: 'Globe',
    features: ['Responsive Design', 'Optimisation SEO & Performances', 'Intégration CMS (WordPress, Laravel, Django)', 'Sécurisation des données']
  },
  {
    id: 'srv2',
    title: 'Automatisation & Pipelines n8n',
    description: "Élimination des tâches répétitives par la création de workflows d'automatisation fluides connectant vos outils quotidiens.",
    iconName: 'Cpu',
    features: ['Scraping & Veille automatique', 'Sychronisation de bases de données', 'Automatisation de rapports', 'Webhooks & Intégration API']
  },
  {
    id: 'srv3',
    title: 'Chatbots Conversationnels IA',
    description: 'Création de chatbots intelligents sur mesure pour vos sites web ou applications de messagerie, disponibles 24h/24 pour guider vos utilisateurs.',
    iconName: 'MessageSquareCode',
    features: ['Botpress & IA générative', 'Intégration WhatsApp & Web', 'Qualification de prospects', 'Passage fluide à un agent humain']
  },
  {
    id: 'srv4',
    title: 'Analyse & Visualisation de Données',
    description: 'Transformation de vos fichiers Excel et bases de données brutes en tableaux de bord visuels et dynamiques pour éclairer vos décisions.',
    iconName: 'BarChart3',
    features: ['Modélisation Power BI', 'Formules Excel avancées', 'Scripts de nettoyage Python', 'Rapports automatisés']
  }
];

export const softSkills = [
  "Esprit d'analyse et de résolution de problèmes",
  "Travail en équipe et collaboration technique",
  "Communication claire (profils techniques & non techniques)",
  "Autonomie et sens de l'initiative",
  "Adaptabilité et apprentissage rapide",
  "Gestion du temps et respect des délais",
  "Orientation solution et résultats"
];

export const qualities = [
  "Capacité d'apprentissage rapide",
  "Adaptabilité",
  "Créatif",
  "Assiduité"
];

export const hobbies = [
  { name: 'Basket-ball', icon: 'Dribbble' },
  { name: 'Jeux vidéo', icon: 'Gamepad2' },
  { name: 'Anime & Manga', icon: 'Tv' },
  { name: 'Musique', icon: 'Music' }
];

export const resources = [
  {
    name: 'Kossi Jean-Claude MESSAN',
    role: 'Développeur au service informatique',
    company: 'KYA-ENERGY GROUP',
    phone: '+228 92 66 73 47 / 96 61 06 93'
  }
];
