/**
 * Catégories des projets ; libellés dans src/i18n (projets.themes), dans cet ordre pour les
 * filtres et pour la page « Nos projets » (corrections de l'ONG, décembre 2026).
 */
export const PROJECT_THEMES = ['conservation', 'restauration', 'filieres', 'sante', 'education'] as const;

/** Pays d'intervention ; libellés dans src/i18n (projets.countries). */
export const COUNTRIES = ['madagascar', 'burkina-faso'] as const;

/**
 * Pictogrammes des projets (Lucide), choisis par projet dans src/content/projets
 * et par action dans les fiches site. Correspondance dans ProjectCard.
 */
export const PROJECT_ICONS = [
  'shield',
  'users',
  'binoculars',
  'sprout',
  'waypoints',
  'droplets',
  'flower',
  'nut',
  'hexagon',
  'trees',
  'scissors',
  'tent',
  'flask',
  'graduation-cap',
] as const;

/**
 * Pictogrammes de la fiche projet (Lucide) : chiffres de la bande sauge et étapes
 * « Comment ça marche », choisis dans le frontmatter du projet. Correspondance dans ProjectPage.
 * Contient tous les PROJECT_ICONS : la pastille de thème du hero reprend l'icône du projet.
 */
export const PROJECT_DETAIL_ICONS = [
  ...PROJECT_ICONS,
  'leaf',
  'search',
  'store',
  'map-pin',
  'calendar',
  'droplet',
  'sun',
  'hand-heart',
  'coins',
  'school',
  'globe',
] as const;
