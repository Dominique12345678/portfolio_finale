import { Project, Experience, Certification, Education, Service } from './types';

export const personalInfo = {
  name: 'Yao Dominique KOTO',
  title: 'Développeur Web & Spécialiste No-Code / IA',
  bio: "Étudiant en Systèmes d'Information, je suis animé par une forte passion pour la programmation, l'automatisation, l'intelligence artificielle et la résolution de problèmes. Je prends plaisir à concevoir des solutions performantes et à développer des outils intelligents répondant à des besoins concrets.",
  avatar: '/images/profil.webp',
  phone: '+228 91 69 69 23 / 97 26 68 10',
  email: 'kotoyaodominique@gmail.com',
  address: 'Lomé, Tokoin Doumasséssé, Togo',
  linkedin: 'https://www.linkedin.com/in/yao-dominique-koto-449b3b296',
  github: 'https://github.com/Dominique12345678',
  cvUrl: '/cv/cv.pdf',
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
    image: '/images/IBM Data Science Professional Certificate.webp',
    credentialUrl: '#'
  },
  {
    id: 'applied-ds-capstone',
    title: 'Applied Data Science Capstone',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Applied Data Science Capstone.webp',
    credentialUrl: '#'
  },
  {
    id: 'ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Machine Learning with Python.webp',
    credentialUrl: '#'
  },
  {
    id: 'data-viz-python',
    title: 'Data Visualization with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Visualization with Python.webp',
    credentialUrl: '#'
  },
  {
    id: 'data-analysis-python',
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Analysis with Python.webp',
    credentialUrl: '#'
  },
  {
    id: 'db-sql-python',
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Databases and SQL for Data Science with Python.webp',
    credentialUrl: '#'
  },
  {
    id: 'python-project-ds',
    title: 'Python Project for Data Science',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Python Project for Data Science.webp',
    credentialUrl: '#'
  },
  {
    id: 'python-ds-ai',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Python for Data Science, AI & Development.webp',
    credentialUrl: '#'
  },
  {
    id: 'ds-methodology',
    title: 'Data Science Methodology',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Science Methodology.webp',
    credentialUrl: '#'
  },
  {
    id: 'tools-ds',
    title: 'Tools for Data Science',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Tools for Data Science.webp',
    credentialUrl: '#'
  },
  {
    id: 'what-is-ds',
    title: 'What is Data Science?',
    issuer: 'IBM',
    date: '2024',
    image: '/images/What is Data Science.webp',
    credentialUrl: '#'
  },
  {
    id: 'gen-ai-elevate-ds',
    title: 'Generative AI: Elevate Your Data Science Career',
    issuer: 'IBM',
    date: '2024',
    image: '/images/GenerativeAIElevateYourDataScienceCareer.webp',
    credentialUrl: '#'
  },
  {
    id: 'ds-career-guide',
    title: 'Data Scientist Career Guide and Interview Preparation',
    issuer: 'IBM',
    date: '2024',
    image: '/images/Data Scientist Career Guide and Interview Preparation.webp',
    credentialUrl: '#'
  },
  {
    id: 'writing-prompts-pro',
    title: 'Start Writing Prompts like a Pro',
    issuer: 'Vanderbilt University',
    date: '2024',
    image: '/images/Start Writing Prompts like a Pro.webp',
    credentialUrl: '#'
  }
];

export const projects: Project[] = [
  // --- WEB PROJECTS ---
  {
    id: 'web5',
    title: 'Coco-Rafia',
    category: 'web',
    description: "Initiative d'économie circulaire et plateforme e-commerce moderne conçue pour valoriser les déchets de noix de coco à Lomé, au Togo (prototype frontend).",
    longDescription: "Coco-Rafia is une initiative d'économie circulaire et une plateforme e-commerce moderne conçue pour valoriser les déchets de noix de coco à Lomé, au Togo. À Lomé, des milliers de noix de coco sont consommées quotidiennement pour leur eau fraîche, laissant derrière elles des montagnes de coques fibreuses encombrant les rues et bouchant les réseaux d'assainissement urbains. Coco-Rafia résout ce défi environnemental en transformant ces résidus en ressources durables d'exception.",
    image: '/images/coco-rafia.webp',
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
      "✓ Design Inspiring & Vert : Sensibilisation des utilisateurs grâce à une identité de marque forte et une esthétique éco-conçue."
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
    image: '/images/g-parc.webp',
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
    image: '/images/domshop.webp',
    technologies: ['Django', 'Python', 'Bootstrap 5', 'JavaScript', 'Chart.js', 'xhtml2pdf', 'django-allauth', 'SweetAlert2'],
    difficulty: "Gestion fluide d'un panier asynchrone sans rechargement de page via AJAX, sécurisation d'un système d'authentification hybride et génération dynamique de factures au format PDF.",
    solution: "Mise en œuvre du framework Django couplé à des requêtes asynchrones Fetch API côté frontend, de la bibliothèque xhtml2pdf pour la conversion de templates HTML en documents PDF, et d'intégrations graphiques dynamiques avec Chart.js.",
    steps: [
      "Espace Client : Page d'accueil dynamique avec arrière-plan vidéo en HERO, catalogue interactif avec filtrage multi-catégories et barre de recherche instantanée.",
      "Panier Intelligent : Gestion de panier dynamique via requêtes AJAX asynchrones (sans rafraîchissement) combinée à des notifications Toast interactives (SweetAlert2).",
      "Authentification Hybride & Dashboard : Connexion classique par mot de passe et intégration Google OAuth 2.0 via django-allauth, avec dashboard client d'historique de commandes et d'épenses.",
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
    image: '/images/techshop.webp',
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

  // --- POWER BI PROJECTS ---
  {
    id: 'pbi1',
    title: "Power BI Dashboard - Challenge Novembre",
    category: 'powerbi',
    description: "Tableau de bord décisionnel interactif développé dans le cadre du Challenge de Novembre, offrant une analyse holistique d'indicateurs de performance.",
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
    technologies: ['Power BI', 'DAX Financier', 'Modèle de données en Flocon'],
    difficulty: "Modélisation de structures financières complexes et de bilans comptables.",
    solution: "Création d'indicateurs de performance clés (KPIs) avec alertes de couleur dynamiques basées sur l'atteinte d'objectifs mensuels.",
    featured: true,
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=bd9054b9-c6a2-4ddc-b72c-052b507b9048&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659',
    demo: 'https://app.powerbi.com/reportEmbed?reportId=bd9054b9-c6a2-4ddc-b72c-052b507b9048&autoAuth=true&ctid=508f3760-9c3f-477a-a0bb-dda3c3b95659'
  },

  // --- AUTOMATIONS ---
  {
    id: 'auto1',
    title: "Agent IA Vocal de Gestion d'Emails",
    category: 'automation',
    description: "Envoi d'emails automatisé piloté par commande vocale ou textuelle. Dites à votre assistant qui contacter — il trouve, rédige et envoie.",
    longDescription: "Ce workflow déploie un agent IA intelligent capable de recevoir une instruction en language naturel, de rechercher automatiquement les coordonnées du destinataire et d'envoyer un email personnalisé, sans aucune intervention manuelle.",
    image: '/images/projet1.webp',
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
    image: '/images/projet2.webp',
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
    image: '/images/projet3.webp',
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
    title: "Veille des Offres IA & Automatisation",
    category: 'automation',
    description: "Chaque matin à 7 h, ce workflow lit huit sites d'offres, fait noter chaque annonce par Gemini et envoie un seul e-mail avec les meilleures.",
    longDescription: "Ce workflow n8n cherche à ma place les missions freelance, les emplois à distance, les stages et les appels d'offres en IA et automatisation. Il écarte ce qui est ancien, hors sujet ou déjà vu, fait noter le reste sur 20 selon mon profil, puis envoie un seul e-mail par jour. Je l'utilise pour ma propre recherche de missions.",
    image: '/images/veille-offres.webp',
    technologies: ['n8n', 'Google Gemini', 'API REST et flux RSS', 'Gmail', 'JavaScript', 'n8n Data Tables'],
    difficulty: "Chaque site renvoie ses annonces dans un format différent, et certains ne répondent pas tous les jours. Il fallait aussi éviter de recevoir deux fois la même offre, et garder un coût d'IA faible.",
    solution: "Un nœud de code ramène toutes les sources au même format, puis filtre par date, par mots-clés entiers et par liens déjà vus. Seules les offres restantes partent vers Gemini, par lots de 10, avec une réponse au format imposé. Elles sont mémorisées après l'envoi de l'e-mail : si un envoi échoue, rien n'est perdu.",
    steps: [
      "Collecte : À 7 h, le workflow interroge les API et les flux RSS de Freelancer, Codeur, Jobicy, Remote OK, We Work Remotely, Himalayas, Emploi Togo et de la Banque mondiale.",
      "Tri : Les annonces trop anciennes, hors sujet ou déjà envoyées sont écartées avant tout appel à l'IA.",
      "Analyse : Gemini donne à chaque offre une note sur 20, un résumé et une raison, selon un profil modifiable.",
      "Envoi : Un seul e-mail regroupe les offres notées 12 ou plus, par type. Un site en panne n'arrête pas les autres, il est signalé dans l'e-mail."
    ],
    impacts: [
      "✓ Un seul e-mail à lire, au lieu de dix sites à ouvrir chaque matin.",
      "✓ Chaque offre arrive avec sa note et la raison de cette note.",
      "✓ Aucune offre n'est envoyée deux fois.",
      "✓ Sources, profil et note minimale se changent en quelques minutes.",
      "✓ Adaptable : appels d'offres d'un secteur, offres d'emploi, annonces de concurrents."
    ],
    featured: true,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto5',
    title: "Rivet, Agent Commercial IA",
    category: 'automation',
    description: "Un agent IA qui répond aux commerciaux sur le stock, les commandes et les tickets, et demande un accord avant toute action sensible. Projet guidé, n8n Academy.",
    longDescription: "Projet guidé réalisé pendant ma formation n8n Academy, avec des données fictives. Rivet est l'assistant de Buchholz Industrial, une entreprise inventée pour le cours. Il cherche dans le catalogue et le support, prépare un appel client et calcule un délai de livraison. Il ne devine ni prix ni stock : s'il ne trouve pas, il le dit.",
    image: '/images/rivet.webp',
    technologies: ['n8n Agents', 'Google Gemini', 'Serveurs MCP', 'Skills', 'n8n Data Tables'],
    difficulty: "L'agent pouvait répondre de mémoire au lieu de chercher, ou lancer une action qui engage l'entreprise.",
    solution: "Des consignes courtes l'obligent à consulter ses outils. Les actions qui modifient des données passent par une approbation humaine, réglée dans l'outil et non dans une simple consigne.",
    steps: [
      "Consignes : Quelques lignes fixent le rôle, le ton et l'interdiction de deviner.",
      "Outils : Deux serveurs MCP donnent accès au catalogue et au support. Un workflow calcule le délai de livraison.",
      "Skills : Une méthode écrite lui apprend à préparer un appel client, étape par étape.",
      "Contrôle : Chaque demande est notée dans une table, et les actions sensibles attendent un accord."
    ],
    impacts: [
      "Une seule question au lieu de plusieurs outils à ouvrir.",
      "Des réponses tirées des données, pas inventées.",
      "Aucune action sensible sans accord humain.",
      "Adaptable : service client, support interne, suivi de commandes."
    ],
    featured: false,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto6',
    title: "Pipeline de Commandes par API",
    category: 'automation',
    description: "Il lit toutes les pages d'une API, relie chaque commande à son client, puis envoie les prioritaires par lots. Projet guidé, n8n Academy.",
    longDescription: "Projet guidé réalisé pendant ma formation n8n Academy, avec des données fictives. Le workflow récupère 75 commandes réparties sur trois pages, ajoute les informations du client et sépare les comptes Enterprise des comptes standard. Les commandes Enterprise à livrer partent par lots de 5, celles des clients standard sont réparties par région.",
    image: '/images/pipeline-commandes.webp',
    technologies: ['n8n', 'API REST', 'Pagination', 'Traitement par lots', 'Authentification par clé'],
    difficulty: "Une API renvoie rarement tout en une fois. Si une page manque, les totaux sont faux sans que rien ne le signale.",
    solution: "La lecture continue page après page jusqu'à la fin. Les envois sont groupés par lots, et les appels de lecture sont relancés en cas d'échec.",
    steps: [
      "Lecture : Les commandes et les clients sont récupérés par API, toutes pages comprises.",
      "Fusion : Chaque commande reçoit la fiche de son client.",
      "Tri : Les comptes Enterprise et standard suivent deux chemins différents.",
      "Envoi : Les commandes Enterprise pas encore livrées partent par lots de 5, les commandes standard sont réparties par région."
    ],
    impacts: [
      "75 commandes lues sur 75 lors du test.",
      "Un envoi progressif, qui ménage l'API de destination.",
      "Les clients prioritaires sont traités à part.",
      "Adaptable : factures, stocks, contacts, inscriptions."
    ],
    featured: false,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto7',
    title: "Réception de Commandes par Webhook",
    category: 'automation',
    description: "Il reçoit une commande, refuse celle qui est incomplète et ignore celle qui arrive deux fois. Projet guidé, n8n Academy.",
    longDescription: "Projet guidé réalisé pendant ma formation n8n Academy, avec des données fictives. Un site envoie sa commande au workflow, qui vérifie les champs obligatoires puis confie le traitement à un second workflow. Celui-ci cherche un doublon, enregistre la commande, la traite et renvoie une réponse claire au site.",
    image: '/images/webhook-commandes.webp',
    technologies: ['n8n', 'Webhook sécurisé', 'Sous-workflow', 'n8n Data Tables', 'API REST'],
    difficulty: "Un site peut envoyer deux fois la même commande, ou oublier un champ. Sans contrôle, le client est traité deux fois.",
    solution: "Le numéro de commande est cherché dans une table avant tout traitement. Une demande incomplète reçoit un code 400 avec la liste des champs attendus.",
    steps: [
      "Réception : Un webhook protégé par une clé reçoit la commande.",
      "Validation : Numéro, client et montant sont obligatoires.",
      "Doublon : Un second workflow cherche la commande dans la table avant de la traiter.",
      "Réponse : Le site reçoit le résultat, accepté ou refusé, avec un message clair."
    ],
    impacts: [
      "Trois cas testés : commande valide, doublon et montant manquant.",
      "Une commande répétée n'est jamais traitée deux fois.",
      "Le second workflow peut servir à d'autres formulaires.",
      "Adaptable : inscriptions, réservations, demandes de devis."
    ],
    featured: false,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto8',
    title: "Rapports de Ventes Automatiques",
    category: 'automation',
    description: "Chaque lundi à 8 h, il réunit ventes et clients, prépare un fichier CSV et envoie le résumé par région sur Discord. Projet guidé, n8n Academy.",
    longDescription: "Projet guidé réalisé pendant ma formation n8n Academy, avec des données fictives. Le workflow rapproche les ventes et la table des clients, calcule le total de chaque commande et les classe. Il produit ensuite un fichier CSV pour l'Europe et un résumé par région, envoyé sur Discord.",
    image: '/images/rapports-ventes.webp',
    technologies: ['n8n', 'API REST', 'n8n Data Tables', 'CSV', 'Discord'],
    difficulty: "Les ventes et les régions des clients se trouvent dans deux endroits différents, et le rapport doit être refait chaque semaine.",
    solution: "Une fusion sur le numéro de client réunit les deux sources. Le reste découle de cette base unique : calculs, filtre, fichier et résumé.",
    steps: [
      "Départ : Le workflow se lance seul chaque lundi à 8 h.",
      "Fusion : 40 ventes sont reliées à 8 clients.",
      "Calcul : Chaque total est calculé, puis les commandes sont classées.",
      "Envoi : Un fichier CSV pour l'Europe, et un résumé des quatre régions sur Discord."
    ],
    impacts: [
      "Un rapport prêt sans copier-coller.",
      "Les mêmes calculs chaque semaine.",
      "L'équipe reçoit le résumé là où elle discute déjà.",
      "Adaptable : stocks, présences, dépenses, indicateurs."
    ],
    featured: false,
    github: 'https://github.com/Dominique12345678',
    demo: '#'
  },
  {
    id: 'auto9',
    title: "Traitement des Avis Clients par IA",
    category: 'automation',
    description: "Une première IA classe l'avis par ton, sujet et urgence, une seconde rédige la réponse. Projet guidé, n8n Academy.",
    longDescription: "Projet guidé réalisé pendant ma formation n8n Academy, avec des données fictives. Le workflow récupère un avis client, le fait classer par un petit modèle rapide, puis demande à un modèle plus grand de rédiger une réponse adaptée au classement. La réponse est ensuite transmise par API.",
    image: '/images/avis-clients.webp',
    technologies: ['n8n', 'Groq', 'Modèles gpt-oss', 'Sortie structurée', 'API REST'],
    difficulty: "Une IA répond en texte libre, alors que la suite du workflow a besoin de champs fixes.",
    solution: "Un analyseur impose le format de la réponse : ton, sujet, urgence et problème principal. Le travail est partagé entre deux modèles, un petit pour classer et un grand pour rédiger.",
    steps: [
      "Collecte : L'avis est récupéré par API.",
      "Classement : Un petit modèle indique le ton, le sujet, l'urgence et le problème principal.",
      "Rédaction : Un modèle plus grand écrit la réponse à partir de ce classement.",
      "Envoi : La réponse est transmise avec le classement."
    ],
    impacts: [
      "Les avis urgents se repèrent tout de suite.",
      "Une réponse prête, dans le bon ton.",
      "Un modèle économique pour la tâche simple.",
      "Adaptable : tickets de support, messages, réclamations."
    ],
    featured: false,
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
