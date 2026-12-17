/**
 * Outils communs aux fichiers de contenu modifiés dans le backoffice (src/content/*.json :
 * équipe, partenaires, chiffres de l'accueil). Les fichiers sont lus au build et vérifiés
 * avec Zod : une erreur de saisie arrête le build avec un message qui dit où chercher.
 *
 * Un champ facultatif laissé vide (absent, `''` ou `{}`) compte comme absent.
 */
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import type { Lang } from '../i18n';

/** `''`, `null` et `{}` → absent. */
function blankToUndefined(value: unknown): unknown {
  if (value === '' || value === null) return undefined;
  if (typeof value === 'object' && !Array.isArray(value) && Object.values(value).every((v) => v === '' || v == null)) {
    return undefined;
  }
  return value;
}

/** Texte obligatoire, non vide. */
export const text = z.string().trim().min(1);

/** Texte facultatif : vide = absent. */
export const optionalText = z.preprocess(blankToUndefined, text.optional());

/** Texte en français et en anglais, les deux obligatoires. */
export const localized = z.object({ fr: text, en: text });

/** Texte facultatif en français et en anglais : absent si les deux sont vides. */
export const optionalLocalized = z.preprocess(blankToUndefined, localized.optional());

/** Liste facultative : absente ou vide = liste vide. */
export function optionalList<T extends z.ZodType>(item: T) {
  return z.preprocess((value) => (value == null || value === '' ? [] : value), z.array(item));
}

/**
 * Lit un fichier de contenu avec son schéma ; en cas d'erreur, le message cite le fichier et
 * le chemin du champ fautif (« partners.3.url »).
 */
export function parseContent<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const issues = result.error.issues.map((issue) => `  - ${issue.path.join('.') || '(racine)'} : ${issue.message}`);
  throw new Error(`Contenu invalide dans ${file} :\n${issues.join('\n')}`);
}

/**
 * Image choisie dans le backoffice : le chemin écrit par le CMS (« /src/assets/photos/equipe/x.webp »)
 * est retrouvé parmi les fichiers chargés par `import.meta.glob` (mêmes clés, depuis la racine).
 */
export function resolveImage(
  images: Record<string, ImageMetadata>,
  path: string | undefined,
  context: string,
): ImageMetadata | undefined {
  if (!path) return undefined;
  const key = path.startsWith('/') ? path : `/${path}`;
  const image = images[key];
  if (!image) throw new Error(`Image « ${path} » introuvable (${context}).`);
  return image;
}

/**
 * Texte d'une page en français et en anglais (src/content/accueil.json, don.json). Une langue
 * laissée vide (ou absente) prend le texte de l'autre : anglais vide → texte français. Les deux
 * vides → texte vide, sans arrêter le build. Le texte est gardé tel quel (espaces compris).
 */
export const pageText = z
  .preprocess(
    (value) => (value == null || value === '' ? {} : value),
    z.object({ fr: z.string().nullish(), en: z.string().nullish() }),
  )
  .transform(({ fr, en }) => {
    const frText = fr?.trim() ? fr : undefined;
    const enText = en?.trim() ? en : undefined;
    return { fr: frText ?? enText ?? '', en: enText ?? frText ?? '' };
  });

/** Bloc de textes d'une page : absent = tous ses textes vides. */
export function textBlock<T extends z.ZodRawShape>(shape: T) {
  return z.preprocess((value) => (value == null || value === '' ? {} : value), z.object(shape));
}

/** Arbre de textes FR/EN réduit à une langue : chaque `{ fr, en }` devient une chaîne. */
export type InLang<T> = T extends { fr: string; en: string }
  ? string
  : T extends readonly (infer U)[]
    ? InLang<U>[]
    : T extends object
      ? { [K in keyof T]: InLang<T[K]> }
      : T;

function isPageText(value: unknown): value is { fr: string; en: string } {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && typeof (value as { fr?: unknown }).fr === 'string' && typeof (value as { en?: unknown }).en === 'string';
}

/** Garde la langue `lang` de chaque texte d'un arbre lu avec `pageText`. */
export function inLang<T>(tree: T, lang: Lang): InLang<T> {
  if (isPageText(tree)) return tree[lang] as InLang<T>;
  if (Array.isArray(tree)) return tree.map((item) => inLang(item, lang)) as InLang<T>;
  if (typeof tree === 'object' && tree !== null) {
    return Object.fromEntries(Object.entries(tree).map(([key, value]) => [key, inLang(value, lang)])) as InLang<T>;
  }
  return tree as InLang<T>;
}
