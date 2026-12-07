/**
 * Données de la page « L'ONG » hors chiffres (ceux-ci sont dans src/data/chiffres.ts, ONG).
 */

import { getPartner, type Partner } from './partenaires';

/**
 * Partenaires scientifiques du programme pilote d'Ambalakalanoro, dans l'ordre de la maquette.
 * Noms et sites web dans src/data/partenaires.ts.
 */
export const RESEARCH_PARTNERS: Partner[] = [
  'cirad',
  'cnrs',
  'rewild',
  'rainforest-trust',
  'mnhn',
  'universite-antananarivo',
  'universite-mahajanga',
  'cnarp',
  'pharmacie-montpellier',
].map(getPartner);

/**
 * Sites de Madagascar présentés sur la page (pastilles « Tous nos sites sur la carte »),
 * clé = nom du fichier dans src/content/sites. Le tableau des filières et des sites est dans
 * src/i18n (ong.sectors.rows). Le chiffre « sites gérés en Afrique » compte tous les sites de
 * la collection (Madagascar et Burkina Faso).
 */
export const SECTOR_SITES = ['vohimana', 'mont-passot', 'ambohidravy', 'ambalakalanoro', 'fohisokina'] as const;
