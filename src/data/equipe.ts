import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import data from '../content/equipe.json';
import type { Lang } from '../i18n';
import { localized, optionalLocalized, optionalText, parseContent, resolveImage, text } from '../lib/cms';

/**
 * Membres de l'équipe et du comité stratégique (page « Équipe »). Le contenu est dans
 * src/content/equipe.json, modifié dans le backoffice (rubrique « Équipe ») ; ce module le lit
 * et le vérifie au build.
 *
 * Photos : dans src/assets/photos/equipe/. Sans photo, la page affiche un avatar neutre
 * (initiales sur fond vert clair, même format).
 */

/** Texte en français et en anglais. */
export type Localized = Record<Lang, string>;

/** Portraits envoyés depuis le backoffice, retrouvés par leur chemin. */
const photos = import.meta.glob<ImageMetadata>('/src/assets/photos/equipe/*.{jpg,jpeg,png,webp,avif}', {
  import: 'default',
  eager: true,
});

const member = {
  name: text,
  /** Chemin du portrait, écrit par le backoffice. */
  photo: optionalText,
  /** Cadrage du portrait (object-position), par défaut centré sur le visage. */
  photoPosition: optionalText,
};

/**
 * Titre d'une section, en deux temps (début en gras, suite en léger). `frInEnglish` : le titre de
 * la page française est écrit en anglais (« Strategic board ») et prend `lang="en"`.
 */
const sectionTitle = z.object({
  titleStrong: localized,
  titleLight: optionalLocalized,
  frInEnglish: z.boolean().optional(),
});

const schema = z.object({
  founder: z.object({ ...member, role: localized, quote: localized }),
  titles: z.object({ france: sectionTitle, madagascar: sectionTitle, experts: sectionTitle }),
  france: z.array(z.object({ ...member, role: localized })),
  madagascar: z.array(z.object({ ...member, role: localized })),
  /** Comité stratégique : la plupart n'ont pas de titre, nom seul. */
  experts: z.array(z.object({ ...member, domain: optionalLocalized, description: optionalLocalized })),
});

const content = parseContent('src/content/equipe.json', schema, data);

/** Remplace le chemin du portrait par l'image chargée. */
function withPhoto<T extends { name: string; photo?: string }>(person: T): Omit<T, 'photo'> & { photo?: ImageMetadata } {
  return { ...person, photo: resolveImage(photos, person.photo, `portrait de ${person.name}, src/content/equipe.json`) };
}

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

/** Membre du comité stratégique. */
export interface Expert extends Member {
  /** Domaine d'expertise, affiché en étiquette. */
  domain?: Localized;
  description?: Localized;
}

export interface Founder extends TeamMember {
  quote: Localized;
}

/** Fondateur, en portrait dans l'en-tête de la page. */
export const FOUNDER: Founder = withPhoto(content.founder);

/** L'équipe en France, dans l'ordre du backoffice. */
export const TEAM_FRANCE: TeamMember[] = content.france.map(withPhoto);

/** L'équipe à Madagascar, dans l'ordre du backoffice. */
export const TEAM_MADAGASCAR: TeamMember[] = content.madagascar.map(withPhoto);

/** Le comité stratégique, dans l'ordre du backoffice. */
export const EXPERTS: Expert[] = content.experts.map(withPhoto);

/** Titre d'une section dans une langue, avec la langue du texte si elle diffère de la page. */
export interface SectionTitle {
  strong: string;
  light?: string;
  lang?: Lang;
}

/** Titres des sections de la page (backoffice), dans la langue de la page. */
export function sectionTitles(lang: Lang): Record<'france' | 'madagascar' | 'experts', SectionTitle> {
  const pick = ({ titleStrong, titleLight, frInEnglish }: z.output<typeof sectionTitle>): SectionTitle => ({
    strong: titleStrong[lang],
    light: titleLight?.[lang],
    lang: lang === 'fr' && frInEnglish ? 'en' : undefined,
  });
  const { france, madagascar, experts } = content.titles;
  return { france: pick(france), madagascar: pick(madagascar), experts: pick(experts) };
}

/** Initiales de l'avatar : première lettre du prénom et du nom (« Paul Le Bourligu » → « PB »). */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = words[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1]! : '';
  return (first.charAt(0) + last.charAt(0)).toLocaleUpperCase('fr');
}
