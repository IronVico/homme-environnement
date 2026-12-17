import { localeUrl, t, type Lang } from '../i18n';
import { CONTACT_FORM_ANCHOR, CONTACT_SUBJECT_PARAM, type ContactSubject } from '../lib/contact';
import { COORDONNEES } from './coordonnees';
import { PROJECT_THEMES, type COUNTRIES } from './projets';

type Country = (typeof COUNTRIES)[number];

export interface NavLink {
  label: string;
  href: string;
}

/** Rubriques du menu principal, dans l'ordre de nav.main (src/i18n). */
export const MAIN_SECTIONS = ['ong', 'sites', 'projets', 'engager', 'ressources', 'contact'] as const;
export type MainSection = (typeof MAIN_SECTIONS)[number];

export interface MainNavLink extends NavLink {
  section: MainSection;
  /** Sous-pages affichées dans le sous-menu déroulant (vide : lien direct). */
  children: NavLink[];
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

/** Chemins des pages existantes, sans préfixe de langue (voir pagePath). */
export const PAGES = {
  ong: 'ong',
  madagascar: 'sites/madagascar',
  burkina: 'sites/burkina-faso',
  projets: 'projets',
  autresProjets: 'projets/autres-projets-soutenus',
  stages: 's-engager/stages-volontariat',
  entreprises: 's-engager/entreprises',
  equipe: 'ong/equipe',
  partenaires: 'ong/partenaires',
  don: 's-engager/faire-un-don',
  mentionsLegales: 'mentions-legales',
  confidentialite: 'confidentialite',
  galerie: 'ressources/galerie',
  rapports: 'ressources/rapports',
  contact: 'contact',
  particuliers: 's-engager/particuliers',
} as const;

/**
 * Adresse de candidature aux stages et au volontariat : bouton mailto « Envoyer mon dossier par
 * e-mail », réponse de la FAQ, et destinataire des messages du formulaire au sujet « Stage et
 * volontariat » (src/pages/api/contact-fields.json.ts).
 */
export const STAGES_EMAIL = 'contact.vsc@homme-environnement.org';

/**
 * Adresse générale de l'ONG, affichée sur la page Contact (et lien mailto de secours si le
 * formulaire ne part pas). Modifiable dans le backoffice : src/data/coordonnees.ts.
 */
export const CONTACT_EMAIL = COORDONNEES.email;

/**
 * Section « S'engager » de l'accueil : destination des liens S'engager tant que la page
 * S'engager (et ses pages Particuliers, Entreprises) n'existe pas.
 */
const HOME_ENGAGE = '/#s-engager';

/** URL de la section S'engager de l'accueil dans une langue (« /#s-engager », « /en/#s-engager »). */
export function engagePath(lang: Lang): string {
  return resolve(lang, HOME_ENGAGE);
}

/** URL d'une page dans une langue : « sites/madagascar » → « /en/sites/madagascar ». */
export function pagePath(lang: Lang, page: keyof typeof PAGES): string {
  return localeUrl(lang, PAGES[page]);
}

/** Formulaire de la page Contact, sujet présélectionné (boutons « Nous écrire »). */
export function contactPath(lang: Lang, subject: ContactSubject): string {
  return `${pagePath(lang, 'contact')}?${CONTACT_SUBJECT_PARAM}=${subject}#${CONTACT_FORM_ANCHOR}`;
}

/**
 * URL de la fiche d'un site, sous la page de son pays :
 * « vohimana » → « /sites/madagascar/vohimana », (« kollo-guiaro », 'burkina-faso') → « /sites/burkina-faso/kollo-guiaro ».
 */
export function sitePath(lang: Lang, site: string, country: Country = 'madagascar'): string {
  return localeUrl(lang, `${countryPath(country)}/${site}`);
}

/** Chemin de la page d'un pays, sans préfixe de langue. */
function countryPath(country: Country): string {
  return country === 'burkina-faso' ? PAGES.burkina : PAGES.madagascar;
}

/** URL de la fiche d'un projet : « plantes-medicinales » → « /projets/plantes-medicinales ». */
export function projectPath(lang: Lang, project: string): string {
  return localeUrl(lang, `${PAGES.projets}/${project}`);
}

/** Page « Nos projets » filtrée sur un thème (paramètre lu par le filtre de la page). */
const projectsByTheme = (theme: string) => `${PAGES.projets}?theme=${theme}`;

/**
 * Destinations des menus. « # » : page pas encore créée. Les autres valeurs sont
 * des chemins sans préfixe de langue, résolus pour la langue de la page.
 * Les libellés sont dans src/i18n ; ici, seulement les destinations, dans le même ordre.
 */
/** Boutons « Faire un don » (pêche) : la page Faire un don, qui envoie ensuite vers HelloAsso. */
export function donatePath(lang: Lang): string {
  return pagePath(lang, 'don');
}

/**
 * « Venir sur le terrain » : la page Stages et volontariat, en haut de page (recette de l'ONG :
 * l'ancre #sites faisait arriver au milieu de la page).
 * TODO offre de séjour (écotourisme) : renvoyer vers la section du site (`site` est déjà passé).
 */
export function fieldPath(lang: Lang, _site?: string): string {
  return pagePath(lang, 'stages');
}

/** Réseaux sociaux (backoffice, rubrique « Coordonnées ») : `null` = pas de compte, lien non affiché. */
export const SOCIAL_URLS = COORDONNEES.socials;

/** Sections de la page L'ONG (ancres) : footer, sous-menu du header et accueil. */
export const ONG_ANCHORS = { approach: 'approche', history: 'histoire' } as const;

/** URL d'une section de la page L'ONG : « /ong/#histoire ». */
export function ongPath(lang: Lang, section: keyof typeof ONG_ANCHORS): string {
  return `${pagePath(lang, 'ong')}#${ONG_ANCHORS[section]}`;
}

/** Colonne « Nos projets » du footer (et sous-menu du header). */
const PROJECTS_COLUMN = 2;

const MAIN_HREFS = [PAGES.ong, '#', PAGES.projets, HOME_ENGAGE, '#', PAGES.contact];
const FOOTER_HREFS = [
  [`${PAGES.ong}#${ONG_ANCHORS.approach}`, `${PAGES.ong}#${ONG_ANCHORS.history}`, PAGES.equipe, PAGES.partenaires],
  [PAGES.madagascar, PAGES.burkina],
  // Une entrée par thème de projet (PROJECT_THEMES, même ordre que les filtres), « Tous les projets »,
  // puis « Autres projets soutenus » : une autre page, hors de la liste filtrée (issue #99).
  [...PROJECT_THEMES.map(projectsByTheme), PAGES.projets, PAGES.autresProjets],
  [PAGES.particuliers, PAGES.stages, PAGES.entreprises],
  [PAGES.rapports, PAGES.galerie, PAGES.contact],
];
const LEGAL_HREFS = [PAGES.mentionsLegales, PAGES.confidentialite];

/**
 * Sous-menus du header : les sous-pages de chaque rubrique sont celles de la
 * colonne correspondante du footer (column), éventuellement tronquée (count) :
 * « Contact » est déjà une entrée du menu, on ne la répète pas sous Ressources.
 */
const SUBMENUS: Partial<Record<MainSection, { column: number; count?: number }>> = {
  ong: { column: 0 },
  sites: { column: 1 },
  projets: { column: PROJECTS_COLUMN },
  engager: { column: 3 },
  ressources: { column: 4, count: 2 },
};

// « # » seul : page pas encore créée. Sinon chemin sans préfixe de langue, avec query et ancre éventuelles.
function resolve(lang: Lang, href: string | undefined): string {
  if (!href || href.startsWith('#')) return '#';
  const [target = '', hash] = href.split('#');
  const [path = '', query] = target.split('?');
  const url = localeUrl(lang, path.replace(/^\//, ''));
  return `${url}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

const zip = (lang: Lang, labels: string[], hrefs: string[]): NavLink[] =>
  labels.map((label, i) => ({ label, href: resolve(lang, hrefs[i]) }));

export function getMainNav(lang: Lang): MainNavLink[] {
  const footer = getFooterNav(lang);
  return zip(lang, t(lang).nav.main, MAIN_HREFS).map((link, i) => {
    const section = MAIN_SECTIONS[i]!;
    const submenu = SUBMENUS[section];
    const children = submenu ? (footer[submenu.column]?.links ?? []).slice(0, submenu.count) : [];
    return { ...link, section, children };
  });
}

/**
 * Libellés de la colonne « Nos projets » : ceux des filtres de la page (projets.themes et
 * « Tous les projets »), pour que menu, footer et filtres ne divergent jamais, puis le titre
 * de la page « Autres projets soutenus ».
 */
function projectsColumnLabels(lang: Lang): string[] {
  const dict = t(lang);
  const { themes, list } = dict.projets;
  return [...PROJECT_THEMES.map((theme) => themes[theme]), list.allThemes, dict.autresProjets.title];
}

export function getFooterNav(lang: Lang): NavColumn[] {
  return t(lang).nav.footer.map((column, i) => ({
    title: column.title,
    links: zip(lang, i === PROJECTS_COLUMN ? projectsColumnLabels(lang) : column.links, FOOTER_HREFS[i] ?? []),
  }));
}

export function getLegalNav(lang: Lang): NavLink[] {
  return zip(lang, t(lang).nav.legal, LEGAL_HREFS);
}
