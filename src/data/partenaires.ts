/**
 * Partenaires et bailleurs de l'ONG (page /ong/partenaires), dans l'ordre d'affichage. Le contenu
 * est dans src/content/partenaires.json, modifié dans le backoffice (rubrique « Partenaires ») ;
 * ce module le lit et le vérifie au build. Les libellés des types sont dans src/i18n
 * (partenaires.types). Un champ que l'ONG n'a pas fourni (description, site H&E, site web) est
 * absent : il n'est pas affiché.
 */
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import data from '../content/partenaires.json';
import type { Lang } from '../i18n';
import { optionalList, optionalLocalized, optionalText, parseContent, resolveImage, text } from '../lib/cms';
import { COUNTRIES } from './projets';

export const PARTNER_TYPES = ['bailleurs', 'entreprises', 'recherche', 'institutions', 'associations'] as const;
export type PartnerType = (typeof PARTNER_TYPES)[number];

export interface Partner {
  /** Identifiant stable (ancres de la page, logos, liste des partenaires de recherche de la page L'ONG). */
  id: string;
  name: string;
  /** Nom en anglais, quand le nom français ne se lit pas tel quel en anglais (« Administration forestière malgache »). */
  nameEn?: string;
  type: PartnerType;
  /**
   * Affiché sur la page Partenaires (/ong/partenaires). `false` : partenaire cité seulement sur
   * les fiches Projet, par exemple en attendant sa description et son logo.
   */
  listed: boolean;
  /** Description en une ou deux phrases. Absente : non fournie par l'ONG, la ligne n'est pas affichée. */
  role?: Record<Lang, string>;
  /** Sites concernés (clé = nom du fichier dans src/content/sites). */
  sites?: string[];
  /** Pays concernés, quand l'ONG cite le pays plutôt qu'un site (libellés : projets.countries). */
  countries?: (typeof COUNTRIES)[number][];
  /** Site de l'organisation, ouvert dans un nouvel onglet. */
  url?: string;
  /**
   * Logo fourni par l'ONG (src/assets/logos/partenaires/…). Absent : logo provisoire de la
   * maquette (voir SHOW_PROVISIONAL_LOGOS), sinon monogramme aux initiales.
   */
  logo?: ImageMetadata;
  /**
   * Version monochrome du logo (src/assets/logos/partenaires-mono/<id>.png, fond transparent),
   * utilisée comme masque en mode sombre. Rattachée automatiquement par identifiant.
   */
  logoMono?: ImageMetadata;
  /** Monogramme affiché sans logo, quand les initiales calculées ne conviennent pas. */
  monogram?: string;
}

/** Logos (src/assets/logos/partenaires/), retrouvés par le chemin écrit par le backoffice ou par identifiant. */
const partnerLogos = import.meta.glob<ImageMetadata>('/src/assets/logos/partenaires/*.{png,jpg,jpeg,webp,avif,svg}', {
  import: 'default',
  eager: true,
});

/**
 * Versions monochromes (src/assets/logos/partenaires-mono/<id>.png, fond transparent), préparées
 * par l'équipe technique : rattachées par identifiant.
 */
const partnerMonoLogos = import.meta.glob<ImageMetadata>('/src/assets/logos/partenaires-mono/*.png', {
  import: 'default',
  eager: true,
});

const schema = z.object({
  partners: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'identifiant en minuscules, chiffres et tirets'),
        name: text,
        nameEn: optionalText,
        type: z.enum(PARTNER_TYPES),
        listed: z.boolean().default(true),
        role: optionalLocalized,
        sites: optionalList(text),
        countries: optionalList(z.enum(COUNTRIES)),
        url: z.preprocess((value) => (value === '' ? undefined : value), z.url().optional()),
        logo: optionalText,
        monogram: optionalText,
      }),
    )
    .superRefine((partners, ctx) => {
      const seen = new Set<string>();
      partners.forEach((partner, i) => {
        if (seen.has(partner.id)) {
          ctx.addIssue({ code: 'custom', path: [i, 'id'], message: `identifiant « ${partner.id} » déjà utilisé` });
        }
        seen.add(partner.id);
      });
    }),
});

const content = parseContent('src/content/partenaires.json', schema, data);

/** Chemin d'un logo d'origine, nommé d'après l'identifiant du partenaire. */
const defaultLogoPath = (id: string) =>
  [`/src/assets/logos/partenaires/${id}.png`, `/src/assets/logos/partenaires/${id}.jpg`].find((path) => partnerLogos[path]);

export const PARTNERS: Partner[] = content.partners.map(({ logo, sites, countries, ...partner }) => {
  const logoPath = logo ?? defaultLogoPath(partner.id);
  // La version monochrome ne vaut que pour le logo d'origine : un logo remplacé dans le
  // backoffice garde ses couleurs en mode sombre.
  const isDefaultLogo = logoPath !== undefined && logoPath === defaultLogoPath(partner.id);
  return {
    ...partner,
    ...(sites.length > 0 && { sites }),
    ...(countries.length > 0 && { countries }),
    logo: resolveImage(partnerLogos, logoPath, `logo de ${partner.name}, src/content/partenaires.json`),
    logoMono: isDefaultLogo ? partnerMonoLogos[`/src/assets/logos/partenaires-mono/${partner.id}.png`] : undefined,
  };
});

/**
 * Logos provisoires de la maquette (src/assets/logos/partenaires-provisoires) : ce ne sont PAS
 * les logos des organisations. Désactivés depuis la livraison des vrais logos par l'ONG (26/10/2026) :
 * un partenaire sans logo fourni affiche son monogramme.
 */
export const SHOW_PROVISIONAL_LOGOS = false;

const provisionalLogos = import.meta.glob<string>('../assets/logos/partenaires-provisoires/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Logo provisoire d'un partenaire (SVG en ligne, couleur du texte), ou undefined. */
export function provisionalLogo(partner: Partner): string | undefined {
  if (!SHOW_PROVISIONAL_LOGOS) return undefined;
  return provisionalLogos[`../assets/logos/partenaires-provisoires/${partner.id}.svg`];
}

// Petits mots ignorés pour les initiales, sauf en tête : « Université d'Antananarivo » → « UA », « La Guilde » → « LG ».
const MINOR_WORDS = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'of', 'the']);

/**
 * Monogramme d'un partenaire sans logo : le sigle tel quel (« CIRAD », « CNRS »),
 * sinon les initiales du premier et du dernier mot significatif (« Rainforest Trust » → « RT »).
 */
export function partnerMonogram(partner: Partner): string {
  if (partner.monogram) return partner.monogram;
  const { name } = partner;
  if (/^[A-Z]{2,6}$/.test(name)) return name;
  const words = name
    .split(/\s+/)
    .map((word) => word.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').replace(/^[dl]['’]/i, ''))
    .filter((word, i) => word && (i === 0 || !MINOR_WORDS.has(word.toLowerCase())));
  const first = words[0] ?? name;
  const last = words.length > 1 ? words[words.length - 1]! : '';
  return (first.charAt(0) + last.charAt(0)).toLocaleUpperCase('fr');
}

/** Nom du partenaire dans la langue de la page. */
export function partnerName(partner: Partner, lang: Lang): string {
  return lang === 'en' && partner.nameEn ? partner.nameEn : partner.name;
}

/** Partenaire par identifiant ; erreur au build si l'identifiant n'existe pas. */
export function getPartner(id: string): Partner {
  const partner = PARTNERS.find((entry) => entry.id === id);
  if (!partner) throw new Error(`Partenaire « ${id} » absent de src/content/partenaires.json (rubrique « Partenaires » du backoffice).`);
  return partner;
}
