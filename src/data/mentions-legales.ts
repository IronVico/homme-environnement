/**
 * Informations légales de la page « Mentions légales » (siège, SIREN, SIRET, téléphone et directeur
 * de la publication donnés par l'ONG : recette de décembre 2026 et issue #90). `null` : valeur pas encore fournie par l'ONG,
 * affichée « [à fournir] » (et la page n'est pas indexée tant qu'il en manque une).
 * Siège, téléphone et e-mail : src/data/coordonnees.ts (modifiables dans le backoffice).
 */
import { COORDONNEES } from './coordonnees';

export const PUBLISHER = {
  headOffice: COORDONNEES.headOffice,
  // Association inscrite au registre d'Alsace-Moselle (droit local) : pas de numéro RNA, le SIREN le remplace.
  siren: '502 315 716' as string | null,
  siret: '502 315 716 00014' as string | null,
  director: 'Olivier Behra' as string | null,
  phone: COORDONNEES.phone,
};

/** Adresse de contact affichée dans l'éditeur du site : celle de la page Contact. */
export const LEGAL_CONTACT_EMAIL = COORDONNEES.email;

/** Date de dernière mise à jour des mentions (texte affiché tel quel). */
export const LEGAL_UPDATED: string | null = '17 décembre 2026';

/** Conception et réalisation du site (nom, et lien vers son site ; `url` facultative). */
export const SITE_DESIGNER: { name: string; url?: string } | null = {
  name: 'Victor Roche',
  url: 'https://www.vr-design.fr/',
};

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
