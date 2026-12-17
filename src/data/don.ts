/**
 * Données de la page « Faire un don » : montants, équivalences, taux fiscal,
 * liens HelloAsso (lus dans src/content/helloasso.json, backoffice), répartition des dépenses, campagne, derniers dons.
 * Les textes (libellés, équivalences rédigées) sont dans src/i18n (clé `don`).
 *
 * Points à confirmer par l'ONG (TODO) :
 * - équivalences « ce que permet votre don » (textes dans src/i18n) ;
 * - objectif et montant collecté de la campagne Ambalakalanoro ;
 * - répartition des dépenses (dernier rapport financier).
 */
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';

import helloassoRaw from '../content/helloasso.json';
import { parseContent } from '../lib/cms';

import impactClasse from '../assets/photos/pilier-responsabilisation-classe.jpg';
import impactPatrouille from '../assets/photos/especes/indri-indri.jpg';
import impactReboisement from '../assets/photos/don/impact-reboisement.jpg';
import impactYlang from '../assets/photos/don/impact-ylang-ylang.jpg';

export type Frequency = 'once' | 'monthly';

/** Montants proposés, dans l'ordre des boutons ; le n-ième montant correspond à la n-ième carte d'impact. */
export const AMOUNTS: Record<Frequency, readonly number[]> = {
  once: [30, 50, 100, 200],
  monthly: [10, 20, 30, 50],
};

/** Montant présélectionné à l'arrivée sur la page (index dans AMOUNTS). */
export const DEFAULT_AMOUNT_INDEX = 1;

/** Montant libre minimum accepté, en euros. */
export const MIN_AMOUNT = 1;

/**
 * Réduction d'impôt sur le revenu des particuliers (dons aux organismes d'intérêt général),
 * dans la limite de 20 % du revenu imposable. L'association délivre des reçus fiscaux
 * (confirmé par l'ONG, recette de décembre 2026).
 */
export const TAX_REDUCTION_RATE = 0.66;

/** Page HelloAsso de l'association, si le champ « Page de l'association » est vidé dans le backoffice. */
const DEFAULT_ASSOCIATION_URL = 'https://www.helloasso.com/associations/association-l-homme-et-l-environnement';

/** Lien facultatif : seule une adresse https:// est gardée ; vide, absent ou invalide → `null`. */
const optionalUrl = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || null)
  .transform((value) => (value && /^https:\/\/\S+$/.test(value) ? value : null));

const helloassoSchema = z.object({
  don: optionalUrl,
  donMensuel: optionalUrl,
  adhesion: optionalUrl,
  boutique: optionalUrl,
  campagne: optionalUrl,
  association: optionalUrl,
});

const helloasso = parseContent('src/content/helloasso.json', helloassoSchema, helloassoRaw);
const associationUrl = helloasso.association ?? DEFAULT_ASSOCIATION_URL;

/**
 * Liens HelloAsso de l'ONG, modifiables dans le backoffice (rubrique « Liens HelloAsso », fichier
 * src/content/helloasso.json). Un lien laissé vide renvoie vers la page de l'association sur
 * HelloAsso, qui liste tous ses formulaires : aucun bouton ne pointe vers `#`.
 */
export const HELLOASSO = {
  /** Bouton « Donner » du formulaire de don (don ponctuel, et mensuel si `donationMonthly` est vide). */
  donation: helloasso.don ?? associationUrl,
  /** Formulaire de don mensuel s'il est distinct ; vide : même formulaire que `donation`. */
  donationMonthly: helloasso.donMensuel ?? '',
  /** Page de l'association sur HelloAsso (liste ses formulaires et boutiques). */
  association: associationUrl,
  /** Formulaire d'adhésion (« Devenir membre », pages Don et Particuliers). */
  membership: helloasso.adhesion ?? associationUrl,
  /** Boutique HelloAsso (produits Aroma Forest, page Particuliers). */
  shop: helloasso.boutique ?? associationUrl,
  /** Formulaire de la campagne en cours (page Don, carte « Campagne »). */
  campaign: helloasso.campagne ?? associationUrl,
  /**
   * Paramètre d'URL qui préremplit le montant sur le formulaire HelloAsso, s'il existe.
   * Aucun paramètre documenté à ce jour : vide, le lien n'emporte pas le montant
   * (le donateur le ressaisit sur HelloAsso). Pour un montant garanti, passer par
   * l'API Checkout de HelloAsso (fonction serveur), voir la PR de la page.
   */
  amountParam: '',
};

/** Vidéo de fond facultative du haut de page (jamais lue avec prefers-reduced-motion). */
export const HERO_VIDEO: { src: string; type: string } | undefined = undefined;

/**
 * Cartes « Ce que permet votre don », dans l'ordre des montants.
 * TODO ONG : équivalences à confirmer (textes dans src/i18n, don.impact.cards).
 */
export const IMPACTS: { photo: ImageMetadata; position: string }[] = [
  { photo: impactReboisement, position: '50% 50%' },
  { photo: impactPatrouille, position: '50% 30%' },
  { photo: impactYlang, position: '50% 40%' },
  { photo: impactClasse, position: '50% 50%' },
];
export const IMPACTS_CONFIRMED = false;

/**
 * « Où va votre argent » : part de chaque poste, en %.
 * TODO ONG : chiffres du dernier rapport financier. `percent: null` affiche « [X] % »
 * et une barre indicative (`placeholderWidth`).
 */
export const SPENDING: { percent: number | null; placeholderWidth: number; color: 'basalte' | 'sauge' | 'ardoise' }[] = [
  { percent: null, placeholderWidth: 75, color: 'basalte' },
  { percent: null, placeholderWidth: 15, color: 'sauge' },
  { percent: null, placeholderWidth: 10, color: 'ardoise' },
];

/** TODO ONG : montant collecté et objectif de la campagne Ambalakalanoro, en euros. */
export const CAMPAIGN: { collected: number | null; goal: number | null } = {
  collected: null,
  goal: null,
};

export interface RecentDonation {
  firstName: string;
  city: string;
  /** En euros. */
  amount: number;
}

/**
 * Dons FICTIFS de la maquette, pour juger le bandeau en développement (`npm run dev`) ou
 * sur un build de recette. Jamais affichés sur le site de production (voir RECENT_DONATIONS).
 */
const DEMO_DONATIONS: RecentDonation[] = [
  { firstName: 'Claire', city: 'Lyon', amount: 50 },
  { firstName: 'Jean-Marc', city: 'Nantes', amount: 30 },
  { firstName: 'Fanja', city: 'Antananarivo', amount: 100 },
];

/**
 * Build de recette : variable d'environnement SITE_ENV=preview au moment du build
 * (`SITE_ENV=preview npm run build`).
 */
const SITE_ENV = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.SITE_ENV;

/**
 * Derniers dons affichés au-dessus du formulaire. Vide : le bandeau n'apparaît pas.
 * En production (tout build, sauf recette), liste vide tant que les vrais dons HelloAsso ne
 * sont pas branchés (prénom et ville seulement, avec l'accord du donateur), voir la PR de la page.
 * En développement et en recette : dons fictifs de la maquette.
 */
export const RECENT_DONATIONS: RecentDonation[] =
  import.meta.env.DEV || SITE_ENV === 'preview' ? DEMO_DONATIONS : [];
