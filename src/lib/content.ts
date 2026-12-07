import { getCollection, render, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/**
 * Sites et projets dans la langue de la page. En anglais, les textes de
 * src/content/sites-en et src/content/projets-en remplacent ceux du fichier français :
 * objets fusionnés champ par champ, listes élément par élément (même ordre que le français),
 * le reste (photos, références, positions) vient du fichier français.
 */

type Site = CollectionEntry<'sites'>;
type Projet = CollectionEntry<'projets'>;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && !('collection' in value) && !('src' in value);

function merge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base) && Array.isArray(override)) {
    return base.map((item, i) => merge(item, override[i])) as T;
  }
  if (isObject(base) && isObject(override)) {
    const result: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(override)) result[key] = merge(base[key], value);
    return result as T;
  }
  // Valeur simple (texte) : celle de la traduction, si elle est du même type.
  return typeof base === typeof override || base === undefined ? (override as T) : base;
}

export async function getSites(lang: Lang, filter?: (site: Site) => boolean): Promise<Site[]> {
  const sites = await getCollection('sites');
  const list = filter ? sites.filter(filter) : sites;
  if (lang === 'fr') return list;
  const translations = new Map((await getCollection('sitesEn')).map((entry) => [entry.id, entry.data]));
  return list.map((site) => ({ ...site, data: merge(site.data, translations.get(site.id)) }));
}

export async function getProjects(lang: Lang, filter?: (project: Projet) => boolean): Promise<Projet[]> {
  const projects = await getCollection('projets');
  const list = (filter ? projects.filter(filter) : projects).sort((a, b) => a.data.order - b.data.order);
  if (lang === 'fr') return list;
  const translations = new Map((await getCollection('projetsEn')).map((entry) => [entry.id, entry.data]));
  return list.map((project) => ({ ...project, data: merge(project.data, translations.get(project.id)) }));
}

/** Texte « Le projet » (corps du fichier) dans la langue de la page. */
export async function renderProjectBody(project: Projet, lang: Lang) {
  if (lang !== 'fr') {
    const translation = (await getCollection('projetsEn')).find((entry) => entry.id === project.id);
    if (translation?.body?.trim()) return { ...(await render(translation)), hasBody: true };
  }
  return { ...(await render(project)), hasBody: Boolean(project.body?.trim()) };
}

/** Lieux d'un projet, pour les cartes et le hero : `places`, sinon les noms de ses sites. */
export function projectPlaces(project: Projet, siteNames: Map<string, string>): string[] {
  return project.data.places ?? project.data.sites.map((ref) => siteNames.get(ref.id) ?? ref.id);
}
