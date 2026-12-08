import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

/**
 * Membres de l'équipe et du comité stratégique (page « Équipe »), d'après la liste
 * envoyée par l'ONG en décembre 2026. Noms en casse homogène, prénom puis nom.
 *
 * Photos : les portraits de la maquette sont provisoires (ils ne représentent pas les
 * vraies personnes) et ne sont pas repris. Sans `photo`, la page affiche un avatar neutre
 * (initiales sur fond vert clair, même format). Pour brancher un vrai portrait :
 * déposer le fichier dans src/assets/photos/equipe/, l'importer ici et le passer en `photo`.
 */

/** Texte en français et en anglais. */
export type Localized = Record<Lang, string>;

export interface Member {
  name: string;
  /** Portrait (fourni par l'ONG). Sans photo : avatar aux initiales. */
  photo?: ImageMetadata;
  /** Cadrage du portrait (object-position), par défaut centré sur le visage. */
  photoPosition?: string;
}

export interface TeamMember extends Member {
  role: Localized;
}

/** Membre du comité stratégique : la plupart n'ont pas de titre dans la liste de l'ONG. */
export interface Expert extends Member {
  /** Domaine d'expertise, affiché en étiquette. */
  domain?: Localized;
  description?: Localized;
}

export interface Founder extends TeamMember {
  quote: Localized;
}

export const FOUNDER: Founder = {
  name: 'Olivier Behra',
  role: { fr: 'fondateur et responsable stratégique', en: 'founder and head of strategy' },
  quote: {
    fr: 'Innover pour que chaque action génère un impact positif réel et durable.',
    // TODO traduction : à relire par l'ONG.
    en: 'Innovating so that every action creates a real and lasting positive impact.',
  },
};

/** L'équipe en France, dans l'ordre de la liste de l'ONG. */
export const TEAM_FRANCE: TeamMember[] = [
  { name: FOUNDER.name, role: { fr: 'Fondateur & responsable stratégique', en: 'Founder & head of strategy' } },
  { name: 'Laurent Bignolas', role: { fr: 'Président', en: 'President' } },
  { name: 'Denis Huber', role: { fr: 'Vice-président', en: 'Vice-president' } },
  { name: 'Jessica Lucas', role: { fr: 'Trésorière & responsable communication', en: 'Treasurer & head of communications' } },
  { name: 'Paul Le Bourligu', role: { fr: 'Coordination & recherche de financements', en: 'Coordination & fundraising' } },
];

/** L'équipe à Madagascar, dans l'ordre de la liste de l'ONG. */
export const TEAM_MADAGASCAR: TeamMember[] = [
  { name: 'Saroy Rasoloson', role: { fr: 'Directrice exécutive à Madagascar', en: 'Executive director in Madagascar' } },
  { name: 'Myora Andriamihaja', role: { fr: 'Coordinatrice de programme', en: 'Programme coordinator' } },
  // TODO ONG : « Président » d'ONG à Madagascar ? Titre repris tel quel de la liste.
  { name: 'Mahefason Razafimahatratra', role: { fr: 'Président', en: 'President' } },
  { name: 'Marc Gansuana', role: { fr: 'Consultant stratégie & opérationnel', en: 'Strategy & operations consultant' } },
  { name: 'Nabih Rabeharisoa', role: { fr: 'Communication & dynamisation', en: 'Communications & community engagement' } },
  {
    name: 'Sophie Rakotomalala',
    role: { fr: 'Développement des programmes sociaux', en: 'Social programme development' },
  },
  {
    name: 'Julien Rajaonarison',
    role: { fr: 'Environnement & production durable', en: 'Environment & sustainable production' },
  },
];

/** Titre de Stéphane Kirkland, repris pour Christian Lubrano (« même titre » dans la liste de l'ONG). */
const KIRKLAND_TITLE = {
  domain: { fr: 'Architecture durable', en: 'Sustainable architecture' },
  description: {
    fr: 'Expert construction bioclimatique, enseignant à Sciences Po Paris',
    en: 'Bioclimatic construction expert, lecturer at Sciences Po Paris',
  },
};

/** Le comité stratégique, dans l'ordre de la liste de l'ONG. Sans titre : nom seul. */
export const EXPERTS: Expert[] = [
  { name: 'Stéphane Kirkland', ...KIRKLAND_TITLE },
  { name: 'Christian Lubrano', ...KIRKLAND_TITLE },
  { name: 'Tadzio Mac Gregor' },
  { name: 'Mélanie Saulnier' },
  { name: 'Michael Grimm' },
  { name: 'Michel Pidoux' },
  { name: 'Fanny Carbillet' },
  { name: 'Héloïse Belmont' },
  { name: 'Christian Busser' },
  { name: 'Florence Cazanobe' },
  { name: 'Léonie Pélissier' },
  { name: 'Laura Betancourt' },
];

/** Initiales de l'avatar : première lettre du prénom et du nom (« Paul Le Bourligu » → « PB »). */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = words[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1]! : '';
  return (first.charAt(0) + last.charAt(0)).toLocaleUpperCase('fr');
}
