/**
 * Textes de la page d'accueil et de la page « Faire un don », en français et en anglais,
 * modifiés dans le backoffice (rubrique « Textes des pages ») : src/content/accueil.json et
 * src/content/don.json. Ce module les lit, les vérifie au build et les remet dans la forme des
 * dictionnaires (src/i18n, clés `home`, `don` et `meta`) : les composants ne changent pas.
 *
 * Un texte anglais laissé vide prend le texte français (et inversement) : un champ vide ne casse
 * pas la page. La mise en page, les liens, les photos et les montants restent dans le code ; les
 * quelques textes qui dépendent du code (descriptions des dessins des chiffres, mentions
 * provisoires « [X] % ») sont passés par src/i18n.
 */
import { z } from 'astro/zod';
import accueilRaw from '../content/accueil.json';
import donRaw from '../content/don.json';
import type { Lang } from '../i18n';
import { inLang, pageText, parseContent, textBlock } from '../lib/cms';

/** Bloc de textes dont toutes les clés sont des textes FR/EN. */
function texts<K extends string>(...keys: K[]) {
  return textBlock(Object.fromEntries(keys.map((key) => [key, pageText])) as Record<K, typeof pageText>);
}

const titled = ['titleStrong', 'titleLight'] as const;

// ---------------------------------------------------------------------------------------------
// Accueil
// ---------------------------------------------------------------------------------------------

const pillar = texts('title', 'text', 'imageAlt');
const engageCard = texts('title', 'text', 'cta');

const accueilSchema = textBlock({
  hero: texts('eyebrow', ...titled, 'lead', 'secondaryCta', 'imageAlt'),
  approach: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    link: pageText,
    biodiversity: pillar,
    economy: pillar,
    communities: pillar,
  }),
  actions: textBlock({
    title: pageText,
    madagascar: texts('name', 'description'),
    burkina: texts('title', 'text', 'imageAlt'),
    supported: texts('title', 'text', 'imageAlt'),
  }),
  engage: textBlock({
    eyebrow: pageText,
    titleStrong: pageText,
    titleLight: pageText,
    individuals: engageCard,
    companies: engageCard,
    field: engageCard,
  }),
  partners: texts('title', 'link'),
  newsletter: texts(...titled, 'text'),
  seo: texts('title', 'description'),
});

const accueil = parseContent('src/content/accueil.json', accueilSchema, accueilRaw);

/** Textes de l'accueil restés dans le code (src/i18n). */
interface HomeCodeTexts {
  /** Noms des dessins des chiffres clés pour les lecteurs d'écran, dans l'ordre des cartes. */
  statIllustrations: string[];
  /** Lien « Tous nos sites » de « Où nous agissons » (pas affiché tant qu'il n'y a pas de page « Nos sites »). */
  actionsLink: string;
}

/** Textes de l'accueil (clé `home` des dictionnaires). */
export function homeTexts(lang: Lang, code: HomeCodeTexts) {
  const { hero, approach, actions, engage, partners, newsletter } = inLang(accueil, lang);
  const { biodiversity, economy, communities, ...approachTitles } = approach;
  const { individuals, companies, field, ...engageTitles } = engage;
  return {
    hero,
    statIllustrations: code.statIllustrations,
    approach: { ...approachTitles, pillars: [biodiversity, economy, communities] },
    actions: { ...actions, link: code.actionsLink },
    /** Dans l'ordre d'affichage : don, entreprises, terrain (liens dans HomePage.astro). */
    engage: { ...engageTitles, cards: [individuals, companies, field] },
    partners,
    newsletter,
  };
}

/** Titre et description de l'accueil pour les moteurs de recherche (clé `meta`). */
export function homeMeta(lang: Lang) {
  const { seo } = inLang(accueil, lang);
  return { homeTitle: seo.title, homeDescription: seo.description };
}

// ---------------------------------------------------------------------------------------------
// Faire un don
// ---------------------------------------------------------------------------------------------

/** Carte d'un site : nom, titre, public visé (en italique) et texte (issue #91). */
const siteCard = texts('name', 'title', 'audience', 'text');

const donSchema = textBlock({
  hero: texts('eyebrow', ...titled, 'lead', 'imageAlt'),
  recent: texts('label', 'text', 'factsLabel'),
  form: texts(
    'label',
    'title',
    'secure',
    'frequencyLabel',
    'once',
    'monthly',
    'amountLabel',
    'perMonth',
    'customLabel',
    'customPlaceholder',
    'customError',
    'taxTitle',
    'taxText',
    'submit',
    'footnote',
  ),
  sites: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    cta: pageText,
    general: texts('name', 'title', 'audience', 'text', 'cta', 'imageAlt'),
    vohimana: siteCard,
    ambalakalanoro: siteCard,
    montPassot: siteCard,
    fohisokina: siteCard,
    ambohidravy: siteCard,
    burkina: siteCard,
  }),
  spending: texts(...titled, 'text', 'field', 'training', 'operating', 'reports'),
  engage: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    member: engageCard,
    shop: engageCard,
    field: engageCard,
    company: engageCard,
  }),
  faq: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    // Une question sans texte (ni question ni réponse) est ignorée.
    items: z.preprocess((value) => (value == null || value === '' ? [] : value), z.array(texts('question', 'answer'))),
  }),
  seo: texts('title', 'description'),
});

const don = parseContent('src/content/don.json', donSchema, donRaw);

/** Textes de la page Don restés dans le code (src/i18n) : mentions provisoires, liées à src/data/don.ts. */
interface DonCodeTexts {
  /** Part d'un poste de dépenses pas encore connue (SPENDING). */
  spendingPlaceholder: string;
  /** Sous les barres de dépenses, tant qu'une part manque. */
  spendingNote: string;
}

/** Textes de la page « Faire un don » (clé `don` des dictionnaires). */
export function donTexts(lang: Lang, code: DonCodeTexts) {
  const { hero, recent, form, sites, spending, engage, faq, seo } = inLang(don, lang);
  const { titleStrong, titleLight, cta, general, ...siteCards } = sites;
  const { field, training, operating, ...spendingTexts } = spending;
  const { member, shop, field: fieldCard, company, ...engageTitles } = engage;
  return {
    title: seo.title,
    description: seo.description,
    hero,
    recent,
    // L'espace avant « par mois » est mis ici : il se perdrait dans le backoffice.
    form: { ...form, perMonth: ` ${form.perMonth}` },
    /** Cartes des sites par clé de src/data/don.ts (DONATION_SITES) ; liens et photos dans DonPage.astro. */
    sites: { titleStrong, titleLight, cta, general, cards: siteCards },
    spending: {
      ...spendingTexts,
      items: [field, training, operating],
      placeholder: code.spendingPlaceholder,
      note: code.spendingNote,
    },
    /** Dans l'ordre d'affichage : adhésion, boutique, terrain, entreprises (liens dans DonPage.astro). */
    engage: { ...engageTitles, cards: [member, shop, fieldCard, company] },
    faq: { ...faq, items: faq.items.filter((item) => item.question || item.answer) },
  };
}
