/**
 * Partenaires et bailleurs de l'ONG (page /ong/partenaires), par type puis dans l'ordre du
 * document de corrections de l'ONG (décembre 2026). Les libellés des types sont dans src/i18n
 * (partenaires.types) ; la description de chaque partenaire est ici, en français et en anglais.
 * Un champ que l'ONG n'a pas fourni (description, site H&E, site web) est absent : il n'est pas affiché.
 * « Site H&E à préciser » dans le document : aucun site n'est lié.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';
import type { COUNTRIES } from './projets';

export const PARTNER_TYPES = ['bailleurs', 'entreprises', 'recherche', 'institutions', 'associations'] as const;
export type PartnerType = (typeof PARTNER_TYPES)[number];

export interface Partner {
  /** Identifiant stable (ancres de la page, logos, liste des partenaires de recherche de la page L'ONG). */
  id: string;
  name: string;
  type: PartnerType;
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

// Logo « dans le dossier » de l'ONG, pas encore livré (monogramme en attendant) : re:wild, la-guilde,
// fondation-lea-nature, tam-tam-phyto-aroma, atelier-des-ors, technicoflor, universite-antananarivo,
// universite-mahajanga, cnarp, pharmacie-montpellier, aefe, ga-mo-wigna, impact-madagascar.
const RAW_PARTNERS: Partner[] = [
  // Bailleurs et fondations
  {
    id: 'rainforest-trust',
    name: 'Rainforest Trust',
    type: 'bailleurs',
    role: {
      fr: 'ONG américaine qui finance la protection des forêts tropicales les plus menacées.',
      en: 'American NGO that funds the protection of the most threatened tropical forests.',
    },
    sites: ['vohimana'],
    url: 'https://www.rainforesttrust.org/',
  },
  {
    id: 'rewild',
    name: 'Re:wild',
    type: 'bailleurs',
    role: {
      fr: 'Organisation internationale de conservation qui protège et restaure la biodiversité.',
      en: 'International conservation organization that protects and restores biodiversity.',
    },
    url: 'https://www.rewild.org/',
    monogram: 'RW',
  },
  {
    id: 'la-guilde',
    name: 'La Guilde',
    type: 'bailleurs',
    role: {
      fr: "Association française créée en 1967 et reconnue d'utilité publique, qui soutient des microprojets de solidarité internationale.",
      en: 'French association founded in 1967 and recognized as being of public utility, which supports international solidarity microprojects.',
    },
    sites: ['vohimana'],
    url: 'https://la-guilde.org/',
  },
  {
    id: 'sos-lemurs',
    name: 'SOS Lemurs – UICN Save Our Species',
    type: 'bailleurs',
    role: {
      fr: "Initiative de l'UICN, financée par la Fondation Hans Wilsdorf, qui soutient depuis 2017 des projets de conservation des lémuriens à Madagascar.",
      en: 'IUCN initiative, funded by the Hans Wilsdorf Foundation, which has supported lemur conservation projects in Madagascar since 2017.',
    },
    url: 'https://www.iucnsos.org/initiative/sos-lemurs/',
  },
  {
    id: 'franklinia',
    name: 'Fondation Franklinia',
    type: 'bailleurs',
    role: {
      fr: 'Fondation privée suisse créée en 2005 pour protéger les espèces d’arbres menacées dans le monde.',
      en: 'Swiss private foundation set up in 2005 to protect threatened tree species worldwide.',
    },
    url: 'https://fondationfranklinia.org/',
  },
  {
    id: 'oif',
    name: 'Organisation internationale de la Francophonie (OIF)',
    type: 'bailleurs',
    role: {
      fr: 'Organisation intergouvernementale qui réunit les États et gouvernements ayant la langue française en commun.',
      en: 'Intergovernmental organization that brings together the states and governments that share the French language.',
    },
    url: 'https://www.francophonie.org/',
  },
  {
    id: 'catholic-relief-services',
    name: 'Catholic Relief Services (CRS)',
    type: 'bailleurs',
    role: {
      fr: "Organisation humanitaire internationale de l'Église catholique des États-Unis, qui mène des programmes d'urgence et de développement.",
      en: 'International humanitarian agency of the Catholic Church in the United States, which runs emergency and development programs.',
    },
    url: 'https://www.crs.org/',
  },
  {
    id: 'univet-nature',
    name: 'Univet Nature',
    type: 'bailleurs',
    role: {
      fr: 'Fonds de dotation créé en 2018 par des vétérinaires et des écologues, qui finance des associations de protection de la nature, notamment à Madagascar.',
      en: 'Endowment fund created in 2018 by veterinarians and ecologists, which funds nature conservation associations, notably in Madagascar.',
    },
    url: 'https://univetnature.org/',
  },
  {
    id: 'fondation-lea-nature',
    name: 'Fondation Léa Nature',
    type: 'bailleurs',
    role: {
      fr: "Fondation qui soutient des projets favorisant la protection de la nature, la souveraineté alimentaire et la prévention des impacts de la dégradation de l'environnement sur la santé.",
      en: 'Foundation that supports projects promoting nature conservation, food sovereignty and the prevention of the health impacts of environmental degradation.',
    },
    countries: ['burkina-faso'],
    url: 'https://fondation-mecenat-leanature.org/fondation-lea-nature/les-missions-de-la-fondation/',
    monogram: 'LN',
  },

  // Entreprises
  {
    id: 'pure-trade',
    name: 'Pure Trade',
    type: 'entreprises',
    role: {
      fr: 'Leader dans le domaine des emballages de luxe et des solutions promotionnelles pour le secteur mondial de la beauté.',
      en: 'Leader in luxury packaging and promotional solutions for the global beauty industry.',
    },
    sites: ['vohimana', 'ambalakalanoro'],
    countries: ['burkina-faso'],
    url: 'https://pure-trade.com/',
  },
  {
    id: 'tam-tam-phyto-aroma',
    name: 'Tam Tam Phyto Aroma',
    type: 'entreprises',
    role: {
      fr: 'Association promouvant l’efficacité et l’innocuité des remèdes traditionnels, qui agit pour une médecine plus proche de la nature.',
      en: 'Association promoting the effectiveness and safety of traditional remedies, working for a medicine closer to nature.',
    },
    sites: ['vohimana'],
    // Pas de lien : tamtamphytoaroma.com a expiré (décembre 2026), adresse à redemander à l'ONG.
    monogram: 'TT',
  },
  {
    id: 'bourrelier-group',
    name: 'Bourrelier Group',
    type: 'entreprises',
    role: {
      fr: 'Groupe familial français fondé en 1975 (anciennement Bricorama), actif dans la distribution de produits de bricolage, de jardin et de décoration.',
      en: 'French family-owned group founded in 1975 (formerly Bricorama), active in the retail of DIY, garden and home decoration products.',
    },
    sites: ['vohimana'],
    url: 'https://www.bourrelier-group.com/',
  },
  {
    id: 'amare-global',
    name: 'Amare Global',
    type: 'entreprises',
    role: {
      fr: 'Entreprise américaine créée en 2016, qui développe des produits naturels de bien-être mental.',
      en: 'American company founded in 2016 that develops natural products for mental wellness.',
    },
    url: 'https://www.amare.com/',
  },
  {
    id: 'bougies-denis-fils',
    name: 'Bougies Denis & Fils',
    type: 'entreprises',
    role: {
      fr: "Fabricant français de bougies et de parfums d'intérieur depuis 1902, labellisé Entreprise du patrimoine vivant.",
      en: 'French maker of candles and home fragrances since 1902, awarded the Living Heritage Company label.',
    },
  },
  {
    id: 'floribis',
    name: 'Floribis',
    type: 'entreprises',
    role: {
      fr: 'Entreprise malgache créée en 2000, qui produit, transforme et exporte vanille, épices et huiles essentielles, et fabrique des cosmétiques naturels à Madagascar.',
      en: 'Malagasy company founded in 2000 that grows, processes and exports vanilla, spices and essential oils, and makes natural cosmetics in Madagascar.',
    },
    url: 'https://floribis.com/',
  },
  {
    id: 'laboratoires-teane',
    name: 'Laboratoires Téane',
    type: 'entreprises',
    role: {
      fr: "Marque française de cosmétiques bio pour les femmes enceintes et les bébés, créée en 2008-2009 par Agnès Ducrocq, qui s'est inspirée de la flore malgache.",
      en: 'French brand of organic cosmetics for pregnant women and babies, created in 2008-2009 by Agnès Ducrocq, inspired by the flora of Madagascar.',
    },
    url: 'https://teane.com/',
  },
  {
    id: 'mahay-expedition',
    name: 'Mahay Expédition',
    type: 'entreprises',
    role: {
      fr: 'Agence de voyages locale basée à Madagascar, spécialisée dans les séjours sur mesure et le tourisme responsable.',
      en: 'Local travel agency based in Madagascar, specializing in tailor-made trips and responsible tourism.',
    },
    url: 'https://www.mahayexpedition.com/',
  },
  {
    id: 'marmalade-fish',
    name: 'Marmalade Fish',
    type: 'entreprises',
    role: {
      fr: "Équipe internationale de facilitateurs et de coachs en leadership qui apportent une dimension humaine au monde des affaires.",
      en: 'International team of facilitators and leadership coaches who bring a human dimension to the business world.',
    },
    url: 'https://www.marmaladefish.com/',
  },
  {
    id: 'perfumista',
    name: 'Perfumista',
    type: 'entreprises',
    role: {
      fr: 'Parfumerie inspirée par l’assemblage « sans limite » de matières premières.',
      en: 'Perfumery inspired by the “limitless” blending of raw materials.',
    },
    url: 'https://perfumista.fr/',
  },
  {
    id: 'films-de-pierre',
    name: 'Les Films de Pierre',
    type: 'entreprises',
    role: {
      fr: "Société de production de cinéma basée à Paris (notamment Anatomie d'une chute et L'Île rouge).",
      en: 'Paris-based film production company (Anatomy of a Fall and The Red Island, among others).',
    },
    url: 'https://www.instagram.com/lesfilmsdepierre/',
  },
  {
    id: 'behave',
    name: 'Behave',
    type: 'entreprises',
    role: {
      fr: "Entreprise française spécialisée dans le sourcing responsable d'ingrédients naturels et de senteurs pour la parfumerie et la cosmétique.",
      en: 'French company specializing in the responsible sourcing of natural ingredients and scents for perfumery and cosmetics.',
    },
    url: 'https://behavesourcing.com/',
  },
  {
    id: 'misa',
    name: 'MISA',
    type: 'entreprises',
    role: {
      fr: "Projet lancé dans le cadre du Groupe de spécialistes des amphibiens et du Plan d'action pour la conservation des amphibiens, pour développer la conservation des amphibiens de Madagascar, d'une grande diversité.",
      en: "Project launched within the Amphibian Specialist Group and the Amphibian Conservation Action Plan, to strengthen the conservation of Madagascar's highly diverse amphibians.",
    },
    url: 'https://www.facebook.com/miaronysahona',
  },
  {
    id: 'atelier-des-ors',
    name: 'Atelier des Ors',
    type: 'entreprises',
    role: {
      fr: 'Entreprise de parfumerie d’exception.',
      en: 'Fine fragrance house.',
    },
    sites: ['ambohidravy'],
    url: 'https://atelierdesors.com/',
  },
  {
    id: 'technicoflor',
    name: 'TechnicoFlor',
    type: 'entreprises',
    countries: ['burkina-faso'],
    url: 'https://www.technicoflor.fr/',
    monogram: 'TF',
  },

  // Recherche
  {
    id: 'cirad',
    name: 'CIRAD',
    type: 'recherche',
    role: {
      fr: 'Organisme français de recherche agronomique et de coopération internationale pour le développement durable des régions tropicales.',
      en: 'French agricultural research and international cooperation organization for the sustainable development of tropical regions.',
    },
    url: 'https://www.cirad.fr/',
  },
  {
    id: 'cnrs',
    name: 'CNRS',
    type: 'recherche',
    role: {
      fr: 'Centre national de la recherche scientifique, principal organisme public de recherche en France.',
      en: 'French National Centre for Scientific Research, the largest public research organization in France.',
    },
    url: 'https://www.cnrs.fr/',
  },
  {
    id: 'mnhn',
    name: "Muséum national d'Histoire naturelle (MNHN)",
    type: 'recherche',
    role: {
      fr: 'Établissement français de recherche, de collections et de diffusion des connaissances sur la nature et la biodiversité.',
      en: 'French institution for research, collections and the sharing of knowledge about nature and biodiversity.',
    },
    sites: ['vohimana'],
    url: 'https://www.mnhn.fr/',
  },
  {
    id: 'parc-zoologique-paris',
    name: 'Parc zoologique de Paris (MNHN)',
    type: 'recherche',
    role: {
      fr: "Zoo du Muséum national d'Histoire naturelle, situé à Paris.",
      en: 'The zoo of the French National Museum of Natural History, in Paris.',
    },
    url: 'https://www.parczoologiquedeparis.fr/fr',
  },
  {
    id: 'universite-antananarivo',
    name: "Université d'Antananarivo",
    type: 'recherche',
    role: {
      fr: 'Université publique de Madagascar, située dans la capitale.',
      en: "Public university of Madagascar, located in the capital.",
    },
    url: 'https://univ-antananarivo.mg/',
  },
  {
    id: 'universite-mahajanga',
    name: 'Université de Mahajanga',
    type: 'recherche',
    role: {
      fr: 'Université publique malgache située à Mahajanga.',
      en: 'Malagasy public university located in Mahajanga.',
    },
    url: 'https://www.mahajanga-univ.mg/',
  },
  {
    id: 'cnarp',
    name: 'CNARP',
    type: 'recherche',
    role: {
      fr: "Centre national d'application des recherches pharmaceutiques : établissement public malgache de recherche sur les plantes et produits naturels aux propriétés thérapeutiques.",
      en: 'National Centre for Applied Pharmaceutical Research: Malagasy public institution researching plants and natural products with therapeutic properties.',
    },
    url: 'https://cnarp.mg/',
  },
  {
    id: 'pharmacie-montpellier',
    name: 'Faculté de pharmacie de Montpellier',
    type: 'recherche',
    role: {
      fr: "Faculté de pharmacie de l'Université de Montpellier.",
      en: 'Faculty of Pharmacy of the University of Montpellier.',
    },
    url: 'https://pharmacie.edu.umontpellier.fr/',
  },

  // Institutions
  {
    id: 'aefe',
    name: 'AEFE',
    type: 'institutions',
    role: {
      fr: "Établissement public français qui anime le réseau des écoles françaises à l'étranger.",
      en: 'French public agency that runs the network of French schools abroad.',
    },
    sites: ['vohimana'],
    url: 'https://www.aefe.gouv.fr/',
  },
  {
    id: 'ministere-environnement',
    name: "Ministère de l'Environnement et du Développement durable (Madagascar)",
    type: 'institutions',
    role: {
      fr: "Ministère malgache en charge de l'environnement, des forêts et des aires protégées.",
      en: 'Malagasy ministry in charge of the environment, forests and protected areas.',
    },
    sites: ['ambohidravy'],
    url: 'https://www.environnement.mg/',
  },
  {
    id: 'ministere-tourisme',
    name: "Ministère du Tourisme et de l'Artisanat (Madagascar)",
    type: 'institutions',
    role: {
      fr: "Ministère malgache en charge du tourisme et de l'artisanat.",
      en: 'Malagasy ministry in charge of tourism and handicrafts.',
    },
    // tourisme.gov.mg redirige vers mta.gov.mg (vérifié en décembre 2026).
    url: 'https://www.mta.gov.mg/',
  },
  {
    id: 'office-tourisme-alaotra-mangoro',
    name: 'Office régional du tourisme Alaotra-Mangoro',
    type: 'institutions',
    role: {
      fr: 'Office chargé de la promotion touristique de la région Alaotra-Mangoro.',
      en: 'Office in charge of promoting tourism in the Alaotra-Mangoro region.',
    },
    sites: ['vohimana'],
    url: 'https://www.facebook.com/p/Office-R%C3%A9gional-du-Tourisme-Alaotra-Mangoro-100063685612982/',
  },

  // Associations et partenaires locaux
  {
    id: 'ga-mo-wigna',
    name: 'Ga Mo Wigna',
    type: 'associations',
    role: {
      fr: 'Association qui renforce la conservation et la gestion rationnelle des ressources naturelles avec la participation des communautés, pour améliorer les conditions de vie des populations du Nahouri.',
      en: 'Association that strengthens the conservation and sound management of natural resources with community participation, to improve living conditions for the people of Nahouri.',
    },
    countries: ['burkina-faso'],
    url: 'https://gamowigna.blogspot.com/',
    monogram: 'GMW',
  },
  {
    id: 'cameleon-center',
    name: 'Caméléon Center Conservation',
    type: 'associations',
    role: {
      fr: 'Association de conservation des caméléons de Madagascar, soutenue notamment par la Fondation Le Pal Nature pour son programme sur le caméléon de Parson, le plus grand caméléon du monde.',
      en: "Association for the conservation of Madagascar's chameleons, supported in particular by the Le Pal Nature Foundation for its program on Parson's chameleon, the largest chameleon in the world.",
    },
    sites: ['vohimana'],
    url: 'https://www.cameleoncenterconservation.org/',
  },
  {
    id: 'sages-femmes-sans-frontieres',
    name: 'Sages-femmes sans frontières',
    type: 'associations',
    role: {
      fr: 'Association française qui lutte depuis 2007 contre la mortalité maternelle et infantile dans les régions privées de structures de santé, en formant les acteurs locaux.',
      en: 'French association that has been fighting maternal and child mortality since 2007 in regions without health facilities, by training local stakeholders.',
    },
    url: 'https://www.sfsf.fr/',
  },
  {
    id: 'amis-de-coralie',
    name: 'Les Amis de Coralie',
    type: 'associations',
    role: {
      fr: 'Association qui vient en aide aux familles et aux enfants atteints du syndrome de DiGeorge, comme Coralie, ainsi qu’aux enfants malades ou en situation de handicap.',
      en: 'Association that helps families and children affected by DiGeorge syndrome, like Coralie, as well as children who are ill or living with a disability.',
    },
    url: 'https://www.facebook.com/associationlesamisdecoralie/',
  },
  {
    id: 'madagascar-voakajy',
    name: 'Madagasikara Voakajy',
    type: 'associations',
    role: {
      fr: 'ONG malgache qui protège les espèces endémiques et leurs habitats avec les communautés locales, par la recherche appliquée, la restauration et la sensibilisation.',
      en: 'Malagasy NGO that protects endemic species and their habitats with local communities, through applied research, restoration and awareness-raising.',
    },
    url: 'https://www.madagasikara-voakajy.org/',
  },
  {
    id: 'maison-familiale-rurale',
    name: 'Maison familiale rurale (MFR) de Vohimana',
    type: 'associations',
    role: {
      fr: "Maison familiale rurale, c'est-à-dire un centre de formation des jeunes en milieu rural, située à Vohimana.",
      en: 'Rural family house, that is, a training center for young people in rural areas, located in Vohimana.',
    },
    sites: ['vohimana'],
  },
  {
    id: 'humy',
    name: 'Humy',
    type: 'associations',
    role: {
      fr: "Association française de solidarité internationale qui finance des projets locaux alliant biodiversité et développement. Elle collecte des dons pour la création d'une filière de vanille sous-bois dans la forêt d'Ambohidravy.",
      en: 'French international solidarity association that funds local projects combining biodiversity and development. It raises donations to create a shade-grown vanilla supply chain in the Ambohidravy forest.',
    },
    sites: ['ambohidravy'],
    url: 'https://humy.org/',
  },
  {
    id: 'rugby-french-flair',
    name: 'Rugby French Flair',
    type: 'associations',
    role: {
      fr: "Association créée en 2010 par d'anciens rugbymen internationaux, qui mène des actions sociales et sportives auprès d'enfants défavorisés, notamment à Madagascar, en Colombie et au Sénégal.",
      en: 'Association founded in 2010 by former international rugby players, which runs social and sports programs for disadvantaged children, notably in Madagascar, Colombia and Senegal.',
    },
    url: 'https://www.rugby-french-flair.com/',
  },
  {
    id: 'imagin',
    name: "Imag'in",
    type: 'associations',
    role: {
      fr: 'Association qui facilite et améliore l’accès à l’éducation en finançant la rénovation ou la construction d’écoles primaires dans les zones les plus pauvres de Madagascar.',
      en: 'Association that makes education more accessible by funding the renovation or construction of primary schools in the poorest areas of Madagascar.',
    },
    url: 'https://www.asso-imagin.com/',
  },
  {
    id: 'impact-madagascar',
    name: 'Impact Madagascar',
    type: 'associations',
    role: {
      fr: "Association malgache à but non lucratif qui met en œuvre et pérennise des actions en faveur de la protection de l'environnement.",
      en: 'Malagasy non-profit association that carries out and sustains environmental protection initiatives.',
    },
    sites: ['ambalakalanoro'],
    url: 'https://www.impactmadagascar.org/',
  },
];

/** Logos fournis par l'ONG (src/assets/logos/partenaires/<id>.png|jpg), rattachés par identifiant. */
const partnerLogos = import.meta.glob<ImageMetadata>('../assets/logos/partenaires/*.{png,jpg}', {
  import: 'default',
  eager: true,
});

function logoFor(id: string): ImageMetadata | undefined {
  return partnerLogos[`../assets/logos/partenaires/${id}.png`] ?? partnerLogos[`../assets/logos/partenaires/${id}.jpg`];
}

const partnerMonoLogos = import.meta.glob<ImageMetadata>('../assets/logos/partenaires-mono/*.png', {
  import: 'default',
  eager: true,
});

export const PARTNERS: Partner[] = RAW_PARTNERS.map((partner) => ({
  ...partner,
  logo: partner.logo ?? logoFor(partner.id),
  logoMono: partnerMonoLogos[`../assets/logos/partenaires-mono/${partner.id}.png`],
}));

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

/** Partenaire par identifiant ; erreur au build si l'identifiant n'existe pas. */
export function getPartner(id: string): Partner {
  const partner = PARTNERS.find((entry) => entry.id === id);
  if (!partner) throw new Error(`Partenaire « ${id} » absent de src/data/partenaires.ts.`);
  return partner;
}
