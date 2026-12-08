/**
 * Coordonnées de la page Contact. `null` : pas encore fournie par l'ONG, affichée « [à fournir] ».
 * L'adresse du siège est celle des mentions légales (PUBLISHER.headOffice), l'e-mail
 * CONTACT_EMAIL et les réseaux SOCIAL_URLS (src/data/navigation.ts).
 */

/** Adresse du bureau à Madagascar, une ligne par élément. TODO ONG : à fournir. */
export const MADAGASCAR_OFFICE: string[] | null = null;

/**
 * Réseaux affichés en pastilles, dans l'ordre de la maquette (comptes confirmés par l'ONG,
 * recette de décembre 2026). Instagram retiré tant que l'ONG n'a pas donné de compte.
 */
export const CONTACT_SOCIALS: { id: 'facebook' | 'instagram' | 'linkedin'; label: string }[] = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'linkedin', label: 'LinkedIn' },
];
