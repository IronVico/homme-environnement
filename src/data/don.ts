/**
 * Données de la page « Faire un don » : montants, taux fiscal, liens HelloAsso (lus dans
 * src/content/helloasso.json, backoffice), sites à soutenir, répartition des dépenses, derniers dons.
 * Les textes sont dans src/content/don.json (backoffice, « Textes des pages »).
 *
 * Point à confirmer par l'ONG (TODO) : répartition des dépenses (dernier rapport financier).
 */
import { z } from 'astro/zod';

import helloassoRaw from '../content/helloasso.json';
import { parseContent } from '../lib/cms';

export type Frequency = 'once' | 'monthly';

/** Montants proposés, dans l'ordre des boutons. */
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

/**
 * Sites qui ont leur formulaire de don HelloAsso (issue #91) : clé du lien dans
 * src/content/helloasso.json (`sites`) → identifiant du site (fichier de src/content/sites/),
 * dans l'ordre des cartes « Choisissez le site que vous soutenez ».
 */
export const DONATION_SITES = {
  vohimana: 'vohimana',
  ambalakalanoro: 'ambalakalanoro',
  montPassot: 'mont-passot',
  fohisokina: 'fohisokina',
  ambohidravy: 'ambohidravy',
  burkina: 'kollo-guiaro',
} as const;

export type DonationSiteKey = keyof typeof DONATION_SITES;

const siteKeys = Object.keys(DONATION_SITES) as DonationSiteKey[];

const helloassoSchema = z.object({
  don: optionalUrl,
  donMensuel: optionalUrl,
  adhesion: optionalUrl,
  boutique: optionalUrl,
  association: optionalUrl,
  /** Un formulaire par site ; vide : formulaire de don général. */
  sites: z
    .object(Object.fromEntries(siteKeys.map((key) => [key, optionalUrl])) as Record<DonationSiteKey, typeof optionalUrl>)
    .partial()
    .nullish(),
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
  /** Boutique HelloAsso (produits Aroma Forest, pages Don et Particuliers). */
  shop: helloasso.boutique ?? associationUrl,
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
 * Formulaire HelloAsso d'un site (cartes de la page Don, boutons « Donner » de la fiche du site
 * et de la page Burkina Faso). Lien vide dans le backoffice : formulaire de don général.
 */
export function siteDonationUrl(key: DonationSiteKey): string {
  return helloasso.sites?.[key] ?? HELLOASSO.donation;
}

/**
 * Formulaire propre à un site, depuis son identifiant (« mont-passot ») : `null` si le site n'en a
 * pas ou si le lien est vide (les boutons « Donner » mènent alors à la page Faire un don).
 */
export function ownSiteDonationUrl(siteId: string): string | null {
  const key = siteKeys.find((k) => DONATION_SITES[k] === siteId);
  return (key && helloasso.sites?.[key]) || null;
}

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
