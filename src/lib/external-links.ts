/**
 * Liens externes (issue #95) : une seule règle pour tout le site, appliquée au HTML de chaque
 * page par src/middleware.ts, en dev comme au build. Elle couvre donc aussi les liens saisis
 * par l'ONG dans le backoffice (JSON, Markdown des fiches) sans toucher à ce contenu.
 *
 * Un lien est externe quand son href mène à un autre domaine que le site (http, https ou //).
 * mailto:, tel:, ancres, chemins du site et PDF du site restent tels quels.
 *
 * Pour chaque lien externe :
 * - target="_blank" et rel="noopener" (les autres valeurs de rel sont gardées) ;
 * - ouverture annoncée aux lecteurs d'écran : ajoutée à aria-label s'il existe (bouton à icône
 *   seule), sinon texte .visually-hidden à la fin du lien ; ajoutée aussi à data-tooltip ;
 * - lien texte seul (ni icône, ni image, ni aria-label) : petite icône « lien externe »,
 *   la même que sur les liens des partenaires.
 * Un lien qui annonce déjà le nouvel onglet n'est pas annoté deux fois.
 */
import { defaultLang, isLang, t, type Lang } from '../i18n';

/** Domaines du site : un lien absolu vers eux reste interne. */
const SITE_HOSTS = new Set(['homme-environnement.org', 'www.homme-environnement.org']);

export function isExternalHref(href: string): boolean {
  const value = href.trim();
  if (!/^(https?:)?\/\//i.test(value)) return false;
  try {
    return !SITE_HOSTS.has(new URL(value, 'https://www.homme-environnement.org').hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** Icône Lucide « external-link » (ISC), 14px comme sur les liens des partenaires. */
const ICON =
  '<svg class="ext-link-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>';

// Attributs d'une balise ouvrante : valeurs entre guillemets comprises (elles peuvent contenir « > »).
const ATTRS = String.raw`((?:[^>"']|"[^"]*"|'[^']*')*)`;
// Zones laissées intactes (scripts, styles, commentaires), puis liens : un <a> ne s'imbrique
// pas dans un autre, le premier </a> qui suit ferme donc le lien.
const PATTERN = new RegExp(
  String.raw`<(script|style)\b[\s\S]*?<\/\1\s*>|<!--[\s\S]*?-->|<a\b${ATTRS}>([\s\S]*?)<\/a\s*>`,
  'gi',
);

function getAttr(attrs: string, name: string): string | undefined {
  const match = new RegExp(String.raw`\s${name}\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))`, 'i').exec(attrs);
  return match ? (match[1] ?? match[2] ?? match[3] ?? '') : undefined;
}

function setAttr(attrs: string, name: string, value: string): string {
  const re = new RegExp(String.raw`\s${name}\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+)`, 'i');
  const attr = ` ${name}="${value}"`;
  return re.test(attrs) ? attrs.replace(re, () => attr) : `${attrs.replace(/\s*\/?$/, '')}${attr}`;
}

function htmlLang(html: string): Lang {
  const lang = /<html\b[^>]*\slang="([a-z]{2})/i.exec(html)?.[1]?.toLowerCase();
  return isLang(lang) ? lang : defaultLang;
}

/** Ajoute nouvel onglet, rel et annonce aux liens externes d'une page HTML. */
export function markExternalLinks(html: string): string {
  const newTab = t(htmlLang(html)).ui.newTab;
  const announced = (text: string | undefined) => !!text && text.includes(newTab);

  return html.replace(PATTERN, (whole, _zone: string | undefined, attrs: string | undefined, content: string | undefined) => {
    if (attrs === undefined || content === undefined) return whole;
    const href = getAttr(attrs, 'href');
    if (href === undefined || !isExternalHref(href)) return whole;

    let next = setAttr(attrs, 'target', '_blank');
    const rel = (getAttr(attrs, 'rel') ?? '').split(/\s+/).filter(Boolean);
    if (!rel.includes('noopener')) rel.push('noopener');
    next = setAttr(next, 'rel', rel.join(' '));

    const label = getAttr(attrs, 'aria-label');
    const tooltip = getAttr(attrs, 'data-tooltip');
    let inner = content;
    if (label !== undefined) {
      if (!announced(label)) next = setAttr(next, 'aria-label', `${label} ${newTab}`);
    } else if (!announced(content)) {
      const textOnly = !/<(svg|img|picture)\b/i.test(content);
      inner = `${content}${textOnly ? ICON : ''}<span class="visually-hidden"> ${newTab}</span>`;
    }
    if (tooltip !== undefined && !announced(tooltip)) next = setAttr(next, 'data-tooltip', `${tooltip} ${newTab}`);

    return `<a${next}>${inner}</a>`;
  });
}
