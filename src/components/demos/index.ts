import { lazy, type ComponentType } from 'react';
import { projects } from '../../data';
import type { Project } from '../../types';

export interface DemoEntry {
  Demo: ComponentType<{ project: Project }>;
  /** Dit au visiteur ce qui est réel et ce qui est simulé. */
  note: string;
  link?: { label: string; href: string };
  /** Vidéo verticale (9:16) placée dans public/videos. */
  video?: { src: string; poster: string; caption: string; /** Même vidéo en 16:9, montrée à partir de 640 px de large. */ wide?: { src: string; poster: string } };
}

const LiveSite = lazy(() => import('./LiveSiteDemo'));
const Parc = lazy(() => import('./ParcDemo'));
const Shop = lazy(() => import('./ShopDemo'));
const Stack = lazy(() => import('./StackDemo'));
const PowerBi = lazy(() => import('./PowerBiDemo'));
const VoiceMail = lazy(() => import('./MailAgentDemo'));
const MailSort = lazy(() => import('./MailSortDemo'));
const Telegram = lazy(() => import('./TelegramDemo'));
const Watch = lazy(() => import('./WatchDemo'));
const Rivet = lazy(() => import('./RivetDemo'));
const Pipeline = lazy(() => import('./PipelineDemo'));
const OrderWebhook = lazy(() => import('./OrderWebhookDemo'));
const SalesReport = lazy(() => import('./SalesReportDemo'));
const Feedback = lazy(() => import('./FeedbackDemo'));

const url = (id: string) => projects.find((p) => p.id === id)?.demo ?? '';
const powerBi = (id: string): DemoEntry => ({
  Demo: PowerBi,
  note: "Démonstration avec des données fictives : elle montre la technique du projet, pas le rapport d'origine. Le vrai rapport s'ouvre avec un compte Microsoft professionnel ou scolaire.",
  link: { label: 'Rapport original', href: url(id) },
});
const workflow = 'Simulation dans votre navigateur, avec des données fictives. Aucun message ne part, et des règles simples remplacent ici le modèle d\'IA du vrai workflow n8n.';

/** Pour ajouter un projet : une entrée ici, avec le même id que dans data.ts. */
export const demos: Record<string, DemoEntry> = {
  web5: {
    Demo: LiveSite,
    note: 'Le vrai site, en ligne. Parcourez la boutique et remplissez un panier directement ici.',
    link: { label: 'Ouvrir le site', href: url('web5') },
  },
  web4: {
    Demo: Parc,
    note: "La vidéo montre les vrais écrans de l'application, avec un parc fictif. La démo à essayer en est une version réduite, recréée pour le navigateur : changez de rôle pour voir ce que chacun peut faire.",
    video: {
      src: '/videos/g-parc-telephone.mp4',
      poster: '/videos/g-parc-telephone.webp',
      wide: { src: '/videos/g-parc-ordinateur.mp4', poster: '/videos/g-parc-ordinateur.webp' },
      caption: "L'application en 30 secondes, avec le son et des sous-titres.",
    },
  },
  web3: { Demo: Shop, note: 'Version réduite de la boutique, avec des produits fictifs. Passez une commande, puis regardez-la arriver côté administration.' },
  web2: { Demo: Stack, note: "Simulation du trajet d'une requête entre les conteneurs. Les routes sont celles de l'API du projet, les données et les durées sont fictives." },
  pbi1: powerBi('pbi1'),
  pbi2: powerBi('pbi2'),
  pbi3: powerBi('pbi3'),
  pbi4: powerBi('pbi4'),
  pbi5: powerBi('pbi5'),
  auto1: { Demo: VoiceMail, note: workflow },
  auto2: {
    Demo: MailSort,
    note: "La vidéo montre le vrai workflow n8n et ses vrais résultats, obtenus avec des e-mails de test. La démo à essayer est une simulation dans votre navigateur : aucun message ne part, et des règles simples y remplacent le modèle d'IA.",
    video: { src: '/videos/tri-mails.mp4', poster: '/videos/tri-mails.webp', caption: 'Le workflow en 29 secondes, avec le son et des sous-titres.' },
  },
  auto3: { Demo: Telegram, note: workflow },
  auto4: {
    Demo: Watch,
    note: "La vidéo montre le vrai workflow n8n et l'e-mail qu'il produit, avec des offres fictives. La démo à essayer est une simulation dans votre navigateur : aucun e-mail ne part, et les notes y sont fixées à l'avance.",
    video: {
      src: '/videos/veille-offres-telephone.mp4',
      poster: '/videos/veille-offres-telephone.webp',
      wide: { src: '/videos/veille-offres-ordinateur.mp4', poster: '/videos/veille-offres-ordinateur.webp' },
      caption: 'Le workflow en 26 secondes, avec une voix, le son et des sous-titres.',
    },
  },
  auto5: {
    Demo: Rivet,
    note: "La vidéo montre l'agent dans n8n. L'échange qui suit est mis en scène à partir de réponses obtenues pendant mes tests. La démo à essayer est une simulation : les réponses y sont fixées à l'avance.",
    video: {
      src: '/videos/rivet-telephone.mp4',
      poster: '/videos/rivet-telephone.webp',
      wide: { src: '/videos/rivet-ordinateur.mp4', poster: '/videos/rivet-ordinateur.webp' },
      caption: 'Le projet en 25 secondes, avec une voix, le son et des sous-titres.',
    },
  },
  auto6: {
    Demo: Pipeline,
    note: "La vidéo montre le vrai workflow n8n et ses vrais résultats, obtenus avec des commandes fictives. La démo à essayer refait les mêmes calculs dans votre navigateur.",
    video: {
      src: '/videos/pipeline-commandes-telephone.mp4',
      poster: '/videos/pipeline-commandes-telephone.webp',
      wide: { src: '/videos/pipeline-commandes-ordinateur.mp4', poster: '/videos/pipeline-commandes-ordinateur.webp' },
      caption: 'Le workflow en 23 secondes, avec une voix, le son et des sous-titres.',
    },
  },
  auto7: {
    Demo: OrderWebhook,
    note: "La vidéo montre le vrai workflow n8n et les réponses obtenues sur trois cas, avec des commandes fictives. La démo à essayer applique les mêmes règles dans votre navigateur : rien n'est envoyé.",
    video: {
      src: '/videos/webhook-commandes-telephone.mp4',
      poster: '/videos/webhook-commandes-telephone.webp',
      wide: { src: '/videos/webhook-commandes-ordinateur.mp4', poster: '/videos/webhook-commandes-ordinateur.webp' },
      caption: 'Le workflow en 24 secondes, avec une voix, le son et des sous-titres.',
    },
  },
  auto8: {
    Demo: SalesReport,
    note: "La vidéo montre le vrai workflow n8n et ses vrais totaux, calculés sur des ventes fictives. La démo à essayer refait les mêmes calculs dans votre navigateur.",
    video: {
      src: '/videos/rapports-ventes-telephone.mp4',
      poster: '/videos/rapports-ventes-telephone.webp',
      wide: { src: '/videos/rapports-ventes-ordinateur.mp4', poster: '/videos/rapports-ventes-ordinateur.webp' },
      caption: 'Le workflow en 25 secondes, avec une voix, le son et des sous-titres.',
    },
  },
  auto9: {
    Demo: Feedback,
    note: "La vidéo montre le vrai workflow n8n avec un avis fictif ; les réponses de l'IA y sont fixées à l'avance. La démo à essayer remplace l'IA par des règles simples. Écrivez votre propre avis.",
    video: {
      src: '/videos/avis-clients-telephone.mp4',
      poster: '/videos/avis-clients-telephone.webp',
      wide: { src: '/videos/avis-clients-ordinateur.mp4', poster: '/videos/avis-clients-ordinateur.webp' },
      caption: 'Le workflow en 23 secondes, avec une voix, le son et des sous-titres.',
    },
  },
};
