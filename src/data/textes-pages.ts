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

const impactCard = texts('theme', 'title', 'text', 'imageAlt');
const otherCard = texts('title', 'text', 'cta');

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
    'impactLead',
    'customLabel',
    'customPlaceholder',
    'customError',
    'taxTitle',
    'taxText',
    'submit',
    'footnote',
  ),
  impact: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    text: pageText,
    reforestation: impactCard,
    patrol: impactCard,
    supplyChain: impactCard,
    education: impactCard,
  }),
  spending: texts(...titled, 'text', 'field', 'training', 'operating', 'reports'),
  further: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    member: texts('eyebrow', 'title', 'text', 'cta'),
    campaign: texts('badge', 'title', 'imageAlt', 'progressLabel', 'cta', 'share', 'shareText'),
  }),
  other: textBlock({
    titleStrong: pageText,
    titleLight: pageText,
    shop: otherCard,
    civicService: otherCard,
    company: otherCard,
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
  /** Après le texte des équivalences, tant qu'elles ne sont pas confirmées (IMPACTS_CONFIRMED). */
  impactTodo: string;
  /** Part d'un poste de dépenses pas encore connue (SPENDING). */
  spendingPlaceholder: string;
  /** Sous les barres de dépenses, tant qu'une part manque. */
  spendingNote: string;
  /** Avancement de la campagne ; {collected}, {goal} : montants (CAMPAIGN). */
  campaignProgress: string;
  /** Avancement de la campagne, tant que les montants manquent. */
  campaignProgressTodo: string;
}

/** Textes de la page « Faire un don » (clé `don` des dictionnaires). */
export function donTexts(lang: Lang, code: DonCodeTexts) {
  const { hero, recent, form, impact, spending, further, other, faq, seo } = inLang(don, lang);
  const { reforestation, patrol, supplyChain, education, ...impactTexts } = impact;
  const { field, training, operating, ...spendingTexts } = spending;
  const { shop, civicService, company, ...otherTitles } = other;
  return {
    title: seo.title,
    description: seo.description,
    hero,
    recent,
    // L'espace avant « par mois » est mis ici : il se perdrait dans le backoffice.
    form: { ...form, perMonth: ` ${form.perMonth}` },
    impact: { ...impactTexts, todo: code.impactTodo, cards: [reforestation, patrol, supplyChain, education] },
    spending: {
      ...spendingTexts,
      items: [field, training, operating],
      placeholder: code.spendingPlaceholder,
      note: code.spendingNote,
    },
    further: {
      ...further,
      campaign: { ...further.campaign, progress: code.campaignProgress, progressTodo: code.campaignProgressTodo },
    },
    other: { ...otherTitles, cards: [shop, civicService, company] },
    faq: { ...faq, items: faq.items.filter((item) => item.question || item.answer) },
  };
}
