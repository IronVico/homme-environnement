/**
 * Informations légales de la page « Mentions légales » (siège, SIRET et directeur de la publication
 * donnés par l'ONG dans la recette de décembre 2026). `null` : valeur pas encore fournie par l'ONG,
 * affichée « [à fournir] » (et la page n'est pas indexée tant qu'il en manque une).
 */
export const PUBLISHER = {
  headOffice: '4 rue du 3ème Spahis Marocain, 68290 Bourbach-le-Bas, France' as string | null,
  rna: null as string | null, // TODO ONG : numéro RNA (W…)
  siret: '502 315 716 00014' as string | null,
  director: 'Olivier Behra' as string | null,
  // Numéro fourni par l'ONG (recette de décembre 2026), mais c'est un portable : ne le publier
  // qu'avec l'accord de Victor. TODO ONG : numéro à publier (une ligne fixe de préférence).
  phone: null as string | null,
};

/** Adresse de contact affichée dans l'éditeur du site (confirmée par l'ONG, recette de décembre 2026). */
export const LEGAL_CONTACT_EMAIL = 'contact@homme-environnement.org';

/** Date de dernière mise à jour des mentions (texte affiché tel quel). TODO ONG : à fournir. */
export const LEGAL_UPDATED: string | null = null;

/** Conception et réalisation du site. TODO ONG : nom à fournir. */
export const SITE_DESIGNER: string | null = null;

/** Hébergeur du site (offre d'hébergement Web de l'ONG chez OVHcloud). */
export const HOST = {
  name: 'OVH SAS',
  // Pays : texte traduit (mentionsLegales.hosting.country).
  address: ['2 rue Kellermann', '59100 Roubaix'],
  url: 'https://www.ovhcloud.com/fr/',
  urlLabel: 'ovhcloud.com',
};

/** Auteurs des photographies du site, dans l'ordre de la maquette. */
export const PHOTOGRAPHERS = ['Olivier Behra', 'Day Nabih', 'Marc Gansuana', 'Langaha Be'];
