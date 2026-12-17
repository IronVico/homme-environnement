import { statSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import data from '../content/rapports.json';
import type { Lang } from '../i18n';
import { localized, optionalLocalized, optionalText, parseContent, resolveImage, text } from '../lib/cms';

/**
 * Documents de la page « Rapports et études » (src/components/RapportsPage.astro) et
 * présentations PDF des fiches de site (src/components/SitePage.astro).
 * Le contenu est dans src/content/rapports.json, modifié dans le backoffice (rubrique
 * « Rapports et études ») ; ce module le lit et le vérifie au build.
 *
 * PDF : dans public/documents/ (chemin « /documents/rapport-annuel-2026.pdf »). Le poids affiché
 * est calculé au build à partir du fichier : rien à saisir.
 * Tant qu'un document n'a pas de fichier, la page affiche « [PDF à fournir] ».
 */

/** Types de document, dans l'ordre des pastilles de filtre. */
export const REPORT_TYPES = ['annuel', 'financier', 'etude', 'site'] as const;
export type ReportType = (typeof REPORT_TYPES)[number];

/** Langue du document : en français, ou bilingue français-anglais. */
export const REPORT_LANGUAGES = ['fr', 'fr-en'] as const;
export type ReportLanguage = (typeof REPORT_LANGUAGES)[number];

/** Couvertures envoyées depuis le backoffice, retrouvées par leur chemin. */
const covers = import.meta.glob<ImageMetadata>('/src/assets/photos/rapports/*.{jpg,jpeg,png,webp,avif}', {
  import: 'default',
  eager: true,
});

const schema = z.object({
  documents: z
    .array(
      z.object({
        id: text.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'en minuscules, chiffres et tirets'),
        title: localized,
        type: z.enum(REPORT_TYPES),
        /** Année couverte par le document. */
        year: z.preprocess((value) => (typeof value === 'number' ? String(value) : value), optionalText),
        /** Chemin du PDF, depuis public/ : « /documents/rapport-annuel-2025.pdf ». */
        file: optionalText.refine((file) => !file || /^\/documents\/[^/]+\.pdf$/i.test(file), {
          message: 'un PDF de public/documents/ (« /documents/nom.pdf »)',
        }),
        language: z.preprocess((value) => value || undefined, z.enum(REPORT_LANGUAGES).default('fr')),
        pages: z.preprocess((value) => (value === '' || value == null ? undefined : value), z.number().int().positive().optional()),
        /** Date de publication, telle qu'affichée : « juin 2026 ». */
        published: optionalLocalized,
        /** Résumé (document à la une). */
        summary: optionalLocalized,
        /** Couverture (document à la une) : « /src/assets/photos/rapports/x.jpg ». */
        cover: optionalText,
        /** Site présenté par le document : le PDF est aussi proposé sur la fiche du site. */
        site: optionalText,
        /** Mis à la une en haut de la page Rapports (le premier coché). */
        featured: z.preprocess((value) => value ?? false, z.boolean()),
        /** Document dont l'existence reste à confirmer : « [à fournir] » après le titre. */
        pending: z.preprocess((value) => value ?? false, z.boolean()),
      }),
    )
    .min(1),
});

const content = parseContent('src/content/rapports.json', schema, data);

const ids = new Set<string>();
for (const document of content.documents) {
  if (ids.has(document.id)) throw new Error(`Identifiant « ${document.id} » en double dans src/content/rapports.json.`);
  ids.add(document.id);
}

/** Poids du PDF en octets, lu dans public/ au build. Un fichier absent arrête le build. */
function fileSize(file: string, id: string): number {
  try {
    return statSync(join(process.cwd(), 'public', file)).size;
  } catch {
    throw new Error(`PDF « ${file} » introuvable dans public/ (document « ${id} », src/content/rapports.json).`);
  }
}

/** Poids affiché : « 4,9 Mo » en français, « 4.9 MB » en anglais ; en ko sous 1 Mo. */
export function formatSize(bytes: number, lang: Lang): string {
  const mega = bytes / 1_000_000;
  const [value, unit] = mega >= 1 ? [mega, lang === 'fr' ? 'Mo' : 'MB'] : [bytes / 1000, lang === 'fr' ? 'ko' : 'KB'];
  const number = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: mega >= 10 || mega < 1 ? 0 : 1 }).format(value);
  return `${number} ${unit}`;
}

const documents = content.documents.map((document) => ({
  ...document,
  bytes: document.file ? fileSize(document.file, document.id) : undefined,
  cover: resolveImage(covers, document.cover, `couverture de « ${document.id} », src/content/rapports.json`),
}));

export interface Report {
  /** Identifiant stable (ancre de la liste). */
  id: string;
  title: string;
  type: ReportType;
  year?: string;
  /** Chemin du PDF dans public/. */
  file?: string;
  /** Poids du fichier, tel qu'affiché : « 4,9 Mo ». */
  size?: string;
  /** Langue du PDF. */
  language: ReportLanguage;
  pages?: number;
  published?: string;
  summary?: string;
  /** Couverture (document à la une) ; sans elle, couverture provisoire dessinée par le site. */
  cover?: ImageMetadata;
  /** Identifiant du site présenté (src/content/sites). */
  site?: string;
  featured: boolean;
  pending: boolean;
}

/** Documents dans la langue de la page, dans l'ordre du fichier. */
export function getReports(lang: Lang): Report[] {
  return documents.map((document) => ({
    ...document,
    title: document.title[lang],
    published: document.published?.[lang],
    summary: document.summary?.[lang],
    size: document.bytes === undefined ? undefined : formatSize(document.bytes, lang),
  }));
}

/** Document à la une : le premier coché, sinon le premier de la liste. */
export function featuredReport(reports: Report[]): Report {
  return reports.find((report) => report.featured) ?? reports[0]!;
}

/** Présentation PDF d'un site (fiche du site), s'il y en a une avec son fichier. */
export function siteReport(lang: Lang, site: string): Report | undefined {
  return getReports(lang).find((report) => report.site === site && report.file);
}

/**
 * Langue de destination du lien (hreflang) : un PDF en français lié depuis une page anglaise
 * est signalé ; bilingue, rien à signaler.
 */
export function reportHreflang(report: Report, lang: Lang): 'fr' | undefined {
  return lang !== 'fr' && report.language === 'fr' ? 'fr' : undefined;
}
