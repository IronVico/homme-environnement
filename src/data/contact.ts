/**
 * Coordonnées de la page Contact, tirées de src/data/coordonnees.ts (modifiables dans le
 * backoffice, rubrique « Coordonnées »). `null` : pas encore fournie, affichée « [à fournir] ».
 */
import { COORDONNEES } from './coordonnees';

/** Adresse du bureau à Madagascar, une ligne par élément. */
export const MADAGASCAR_OFFICE: string[] | null = COORDONNEES.madagascarOffice;

/** Réseaux affichés en pastilles, dans l'ordre de la maquette : seulement ceux qui ont un lien. */
export const CONTACT_SOCIALS = (
  [
    { id: 'facebook', label: 'Facebook' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'instagram', label: 'Instagram' },
  ] as const
).flatMap((social) => {
  const url = COORDONNEES.socials[social.id];
  return url ? [{ ...social, url }] : [];
});
