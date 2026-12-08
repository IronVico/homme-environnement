import { z } from 'astro/zod';
import homeData from '../content/chiffres-accueil.json';
import type { Lang } from '../i18n';
import { optionalText, parseContent, text } from '../lib/cms';

/**
 * Chiffres de Madagascar et de ses sites, réunis ici pour être changés en un seul endroit.
 *
 * Sources : corrections de l'ONG (document « Propositions correction site web », décembre 2026),
 * qui font référence pour les chiffres clés des fiches et la page Burkina Faso ; présentations PDF
 * des sites (octobre 2026) pour le reste. Les chiffres nationaux de Madagascar viennent encore de
 * l'ancien site et du rapport 2025. Un chiffre absent n'est pas affiché sur la page pays et s'affiche
 * « [à fournir] » sur la fiche du site ; `null` pour un site affiche « [Chiffres à fournir] »
 * sur la page pays. Les chiffres affichés sur une fiche sont choisis dans le
 * frontmatter du site (champ `figures`).
 */

export interface SiteFigures {
  /** Surface protégée, en hectares. */
  hectares?: number;
  /** Forêt naturelle, en hectares. */
  naturalForest?: number;
  /** Mangrove, en hectares. */
  mangrove?: number;
  /** Zone de conservation stricte, en hectares. */
  conservationArea?: number;
  /** Surface reboisée, en hectares. */
  reforested?: number;
  /** Années de présence de l'ONG sur le site. */
  years?: number;
  /** Bénéficiaires directs. */
  beneficiaries?: number;
  /** Espèces animales recensées. */
  animalSpecies?: number;
  /** Espèces de vertébrés recensées. */
  vertebrateSpecies?: number;
  /** Espèces au statut défavorable sur la liste rouge de l'UICN. */
  threatenedSpecies?: number;
  /** Espèces de lémuriens présentes sur le site. */
  lemurSpecies?: number;
  /** Espèces de grenouilles. */
  frogSpecies?: number;
  /** Individus d'une espèce phare recensés sur le site (grenouille arlequin). */
  frogsCounted?: number;
  /** Plantes médicinales recensées. */
  medicinalPlants?: number;
  /** Lacs. */
  lakes?: number;
  /** Familles ayant accès à l'eau potable grâce à l'adduction solaire. */
  families?: number;
  /** Élèves sensibilisés dans les écoles. */
  pupils?: number;
  /** Associations locales qui portent les activités du site. */
  associations?: number;
}

/** Chiffres clés de la page Burkina Faso (corrections de l'ONG, décembre 2026). */
export const BURKINA = {
  /** Corridor naturel entre Kaboré Tambi et Nazinga, en hectares… */
  corridorHectares: 4500,
  /** …et sa longueur, en kilomètres. */
  corridorKm: 41,
  /** Villages accompagnés : Kollo, Torem et Koro, commune de Guiaro. */
  villages: 3,
  /** Femmes actives à Kollo et Torem. */
  women: 45,
};

export const MADAGASCAR = {
  /** Surface protégée sur l'ensemble des sites (≈) : somme des sites connus. */
  hectares: 5250,
  /** Bénéficiaires directs (≈)… */
  beneficiaries: 3400,
  /** …sur environ ce nombre d'habitants (sert aussi à l'anneau de la carte). */
  inhabitants: 5700,
  /** Espèces animales menacées présentes sur les sites. */
  threatenedSpecies: 84,
};

/** Textes autour d'un chiffre clé de l'accueil, dans une langue (« + de 30 ans », « 30+ years »). */
const homeStatText = z.object({
  /** Avant le chiffre : « + de », « ≈ ». */
  prefix: optionalText,
  /** Accolé après le chiffre, sans espace : « + ». */
  suffix: optionalText,
  /** Unité : « ans », « ha ». */
  unit: optionalText,
  /** Texte sous le chiffre. */
  text,
});

const homeStat = z.object({ value: z.number().nonnegative(), fr: homeStatText, en: homeStatText });

/**
 * Chiffres clés de l'accueil (bande sauge), un par carte, dans l'ordre d'affichage : chaque carte
 * a son illustration (HomePage.astro). Contenu dans src/content/chiffres-accueil.json, modifié
 * dans le backoffice (rubrique « Chiffres de l'accueil »).
 */
export const HOME_STATS = parseContent(
  'src/content/chiffres-accueil.json',
  z.object({
    /** Années de présence (« + de 30 ans »), depuis 1993. */
    years: homeStat,
    /** Sites protégés à Madagascar (repris dans « Où nous agissons »). */
    madagascarSites: homeStat,
    /** Forêts protégées avec les communautés, en hectares. */
    hectares: homeStat,
    /** Arbres plantés. */
    treesPlanted: homeStat,
    /** Personnes soutenues directement (environ). */
    peopleSupported: homeStat,
  }),
  homeData,
);

/** Valeurs des chiffres clés de l'accueil. */
export const HOME = {
  years: HOME_STATS.years.value,
  madagascarSites: HOME_STATS.madagascarSites.value,
  hectares: HOME_STATS.hectares.value,
  treesPlanted: HOME_STATS.treesPlanted.value,
  peopleSupported: HOME_STATS.peopleSupported.value,
};

/** Cartes de l'accueil, dans l'ordre d'affichage, avec leur illustration (StatCard). */
const HOME_CARDS = [
  { key: 'years', illustration: 'ring' },
  { key: 'madagascarSites', illustration: 'sites' },
  { key: 'hectares', illustration: 'dots' },
  { key: 'treesPlanted', illustration: 'bars' },
  { key: 'peopleSupported', illustration: 'families' },
] as const;

/**
 * Props des cartes de chiffres de l'accueil (StatsBand), dans une langue.
 * `illustrationLabels` : noms des illustrations, dans l'ordre des cartes (src/i18n, home.statIllustrations).
 */
export function homeStatCards(lang: Lang, illustrationLabels: readonly string[]) {
  return HOME_CARDS.map(({ key, illustration }, i) => {
    const stat = HOME_STATS[key];
    return { value: stat.value, ...stat[lang], illustration, illustrationLabel: illustrationLabels[i]! };
  });
}

/**
 * Chiffres et dates de la page « L'ONG » (texte de Tadzio, comité, octobre 2026 ;
 * frise revue par l'ONG en décembre 2026).
 * Les textes qui les entourent sont dans src/i18n (clé `ong`), avec des repères {n}.
 * TODO ONG : les valeurs marquées « à confirmer » doivent être validées avant la mise en ligne.
 */
export const ONG = {
  /**
   * Création de l'association (confirmé par Paul, 22/10/2026). On affiche « depuis 1993 »,
   * jamais un nombre d'années qu'il faudrait mettre à jour chaque année.
   */
  founded: 1993,
  /** Espèces menacées protégées dans les sanctuaires (minimum : « 150+ »)… */
  threatenedSpecies: 150,
  /** …dont en danger critique. */
  criticallyEndangered: 18,
  /** Paysans soutenus dans les filières (6 000, confirmé par l'ONG, recette de décembre 2026). */
  farmers: 6000,
  /**
   * Arbres plantés à Vohimana. TODO à confirmer : 500 000 dans le texte de Tadzio,
   * 400 000 sur l'accueil (HOME.treesPlanted, confirmé par l'ONG en décembre 2026).
   */
  treesPlanted: 500_000,
  /** Programme Man & Nature : projets accompagnés (minimum : « 20+ ») dans ce nombre de pays (confirmé par l'ONG, recette de décembre 2026). */
  manNatureProjects: 20,
  manNatureCountries: 15,
  /** Aroma Forest : salariés (environ) et paysans qui en tirent un revenu (minimum). */
  aromaForestEmployees: 50,
  aromaForestFarmers: 5000,
  /**
   * Dates de la frise « Notre histoire », dans l'ordre de la frise (document de l'ONG,
   * décembre 2026). `to: 'now'` s'affiche « aujourd'hui » (texte dans src/i18n, ong.history.now).
   */
  dates: {
    communityConservation: 2001,
    aromaForest: 2001,
    otherSites: { from: 2008, to: 2011 },
    manNature: { from: 2010, to: 2019 },
    resilience: { from: 2017, to: 'now' },
    /** Classement de Vohimana en aire protégée. TODO à confirmer : année (2026) et statut officiel. */
    vohimanaProtected: 2026,
  },
} as const;

/** Par site, clé = nom du fichier dans src/content/sites. */
export const SITE_FIGURES: Record<string, SiteFigures | null> = {
  // TODO ONG : années de présence à confirmer (année de création du site de Vohimana).
  // hectares : surface en gestion (1 545 ha, dont 595 ha de forêt primaire).
  vohimana: {
    hectares: 1545,
    reforested: 400,
    years: 30,
    beneficiaries: 1400,
    lemurSpecies: 12,
    frogSpecies: 70,
    medicinalPlants: 160,
    associations: 9,
  },
  // years et beneficiaries d'Ambalakalanoro, beneficiaries de Mont-Passot : ancien site, absents des PDF.
  // TODO ONG : 5 espèces de lémuriens dans les chiffres clés, 6 dans l'intro des espèces (à arbitrer).
  ambalakalanoro: {
    hectares: 230,
    naturalForest: 50,
    reforested: 100,
    years: 12,
    beneficiaries: 850,
    animalSpecies: 110,
    lemurSpecies: 5,
  },
  'mont-passot': {
    hectares: 190,
    naturalForest: 170,
    reforested: 15,
    lakes: 8,
    years: 15,
    beneficiaries: 600,
    vertebrateSpecies: 70,
    threatenedSpecies: 14,
    lemurSpecies: 3,
  },
  fohisokina: { hectares: 230, conservationArea: 10, reforested: 17, frogsCounted: 32 },
  ambohidravy: {
    hectares: 2430,
    naturalForest: 1400,
    mangrove: 750,
    reforested: 4,
    years: 12,
    vertebrateSpecies: 128,
    threatenedSpecies: 24,
    lemurSpecies: 8,
  },
  // Burkina Faso : les trois villages, présentés sur la page pays ; surface du corridor.
  'kollo-guiaro': { hectares: BURKINA.corridorHectares },
};
