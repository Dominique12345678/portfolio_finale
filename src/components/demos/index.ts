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
  auto4: { Demo: Watch, note: workflow },
};
