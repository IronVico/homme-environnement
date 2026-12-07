import fr from './fr';
import type { Dictionary } from './index';

/**
 * English texts (served under /en/).
 * Interface labels are translated; the home page content is still a copy of the
 * French text, to be translated and validated by the NGO before launch.
 */
const en: Dictionary = {
  meta: {
    siteName: 'Man & the Environment',
    // TODO traduction : description à valider par l'ONG.
    homeDescription:
      'Founded in 1993, Man & the Environment shows in Madagascar and Burkina Faso that fighting poverty and preserving biodiversity can go hand in hand.',
    skipLink: 'Skip to content',
  },

  ui: {
    homeLink: 'Man & the Environment, home',
    logoAlt: 'Man & the Environment',
    donate: 'Donate',
    mainNav: 'Main navigation',
    submenu: 'Submenu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    langSwitcher: 'Language',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    themeLabel: 'Appearance',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    otherLanguage: 'Version française',
    sitemap: 'Site map',
    social: 'Social media',
    socialLinkedin: 'Man & the Environment on LinkedIn',
    socialFacebook: 'Man & the Environment on Facebook',
    footerPitch: 'Preserving biodiversity and supporting the development of local communities since 1993.',
    stampText: 'SINCE 1993 · MADAGASCAR · BURKINA FASO · ',
    stampLabel: 'Man & the Environment, since 1993, Madagascar and Burkina Faso',
    copyright: '© Man & the Environment · Photos © Day Nabih, © Marc Gansuana, © Langaha Be',
    statsLabel: 'Key figures',
    scrollHint: 'Scroll down',
    breadcrumb: 'Breadcrumb',
    breadcrumbHome: 'Home',
    newsletterEmailLabel: 'Your email address',
    newsletterPlaceholder: 'Your email address',
    newsletterSubmit: 'Subscribe',
    shareFacebook: 'Share on Facebook',
    shareLinkedin: 'Share on LinkedIn',
    shareWhatsapp: 'Share on WhatsApp',
    shareEmail: 'Share by email',
    shareCopy: 'Copy link',
    shareCopied: 'Link copied',
    newsletterPending: 'Thank you. Sign-ups open very soon: your address has not been saved yet.',
  },

  nav: {
    main: ['The NGO', 'Our sites', 'Our projects', 'Get involved', 'Resources', 'Contact'],
    footer: [
      { title: 'The NGO', links: ['Our approach', 'Our history', 'Team', 'Partners and funders'] },
      { title: 'Our sites', links: ['Madagascar', 'Burkina Faso'] },
      { title: 'Our projects', links: ['Conservation', 'Reforestation', 'Health', 'Aromatic plants', 'All projects'] },
      { title: 'Get involved', links: ['Individuals', 'Internships and volunteering', 'Companies'] },
      { title: 'Resources', links: ['Reports and studies', 'Photo gallery', 'Contact'] },
    ],
    legal: ['Legal notice', 'Privacy'],
  },

  // TODO traduction : contenu de la home encore en partie en français (copie de fr.ts) ;
  // les textes revus par l'ONG en décembre 2026 sont traduits ci-dessous, à relire par l'ONG.
  home: {
    ...structuredClone(fr.home),
    hero: {
      ...fr.home.hero,
      titleStrong: 'Solutions',
      titleLight: 'lie within the living world',
      lead: 'Since 1993, Man & the Environment has protected biodiversity where it is under threat, by supporting the communities around it.',
    },
    stats: [
      {
        suffix: '+',
        unit: 'years',
        text: 'in the field, in Madagascar, Burkina Faso and elsewhere.',
        illustrationLabel: '30 lines, one for each year in the field',
      },
      {
        unit: 'sites',
        text: 'protected in Madagascar, {villages} villages supported in Burkina Faso.',
        illustrationLabel: '5 dots in a circle, one for each site',
      },
      {
        unit: 'ha',
        text: 'of forest protected with local communities.',
        illustrationLabel: '5 dots, each representing 1,000 hectares',
      },
      {
        text: 'trees planted.',
        illustrationLabel: 'Growing bars for the number of trees planted',
      },
      {
        prefix: '≈',
        text: 'people directly supported.',
        illustrationLabel: 'Two figures, for the people supported',
      },
    ],
    approach: {
      ...fr.home.approach,
      titleStrong: 'Our approach:',
      titleLight: 'nature, development and people, together.',
      pillars: [
        {
          title: 'Protecting biodiversity',
          text: 'We protect exceptionally rich biodiversity areas, where our action makes a difference: lemurs, frogs, birds and plants found nowhere else.',
          imageAlt: fr.home.approach.pillars[0]!.imageAlt,
        },
        {
          title: 'Sustaining the local economy',
          text: "When you earn a living from a tree's fruit, you make sure it is not cut down. Essential oils, shea, honey, crafts: our supply chains support families and ensure these ecosystems survive.",
          imageAlt: fr.home.approach.pillars[1]!.imageAlt,
        },
        {
          title: 'Empowering communities',
          text: 'We train and support local stakeholders so that they can ensure lasting protection.',
          imageAlt: fr.home.approach.pillars[2]!.imageAlt,
        },
      ],
    },
    actions: {
      ...fr.home.actions,
      title: 'Where we work',
      madagascar: {
        name: 'Madagascar',
        description: '{count} sites protected by local communities, exceptionally rich in endemic species.',
      },
      burkina: {
        ...fr.home.actions.burkina,
        title: 'Burkina Faso',
        text: 'Three villages, Kollo, Torem and Koro, along the corridor used by elephants between Kaboré Tambi and Nazinga.',
      },
      supported: {
        ...fr.home.actions.supported,
        title: 'Supported projects',
        text: 'Nicaragua, Cameroon, Kenya, Senegal, Cambodia…',
      },
    },
    engage: {
      ...fr.home.engage,
      eyebrow: 'Get involved',
      cards: [
        {
          title: 'You are an individual',
          text: 'Support field projects directly, as a one-off or every month.',
          cta: 'Donate',
        },
        {
          title: 'You are a company',
          text: 'Fund the protection of an ecosystem and of the supply chains that sustain this balance, with monitored results. Reforestation, CO₂ and conservation: go beyond reducing your impact.',
          cta: 'Act with us',
        },
        {
          title: 'You want to come to the field',
          text: 'Ecotourism, internships, volunteering and research missions: take a hands-on part in our conservation programmes.',
          cta: 'Contact us',
        },
      ],
    },
    partners: { ...fr.home.partners, link: 'See all our partners' },
  },

  // TODO traduction : contenu de la page Madagascar encore en français (copie de fr.ts).
  madagascar: structuredClone(fr.madagascar),

  // TODO traduction : contenu de la page Burkina Faso encore en français (copie de fr.ts).
  burkina: structuredClone(fr.burkina),

  projectCard: {
    link: 'See the project',
    sitesLabel: 'Sites',
  },

  // TODO traduction : fiches site encore en français (copie de fr.ts).
  site: structuredClone(fr.site),

  // TODO traduction : page « Nos projets » encore en français (copie de fr.ts).
  projets: {
    ...structuredClone(fr.projets),
    // TODO traduction : à relire par l'ONG.
    more: {
      text: 'From 2010 to 2019, we also supported other projects around the world.',
      link: 'Other supported projects',
    },
  },

  // TODO traduction : page « Autres projets soutenus » traduite, à relire par l'ONG.
  autresProjets: {
    title: 'Other supported projects',
    description:
      'From 2010 to 2019, Man & the Environment developed biodiversity conservation projects around the world, with local communities and private companies.',
    hero: {
      titleStrong: 'Other supported projects,',
      titleLight: 'all over the world.',
      lead: "From 2010 to 2019, thanks to the commitment to Nature of Xavier Marie, founder of Maisons du Monde, Man & the Environment took up the challenge of showing that biodiversity conservation projects could be developed anywhere in the world, by linking local communities and private companies around natural ingredient supply chains.",
      imageAlt: 'Bird in a palm tree laden with fruit, Nicaragua',
      cta: 'See the projects',
    },
    stats: {
      label: 'The programme in figures',
      yearsText: 'ten years of working with companies.',
      yearsLabel: '10 lines, one for each year of the programme',
      projectsText: 'conservation projects developed.',
      projectsLabel: '21 dots, one for each project',
      countriesText: 'countries, on three continents.',
      countriesLabel: 'Ring of 17 segments, one for each country',
    },
    companies: {
      titleStrong: 'Companies',
      titleLight: 'at our side',
      intro: 'These projects were always developed with private companies as financial partners.',
      listLabel: 'Partner companies',
      outro: 'The programme was then handed over to local stakeholders.',
      imageAlt: 'The team in hiking clothes, backpacks on, posing on a forest path',
      caption: 'President, Strategy Manager and Director of Man & the Environment with the ERuDeF teams in Cameroon in 2012.',
    },
    list: {
      titleStrong: 'On three continents,',
      titleLight: 'one approach',
      lead: 'Protecting a species or a forest by creating a natural ingredient supply chain with local communities.',
      mapLabel: 'World map: countries where projects were carried out, from Colombia to Indonesia',
      pinLabel: 'See the projects: {country}',
      filterCountry: 'Filter by country',
      allCountries: 'All countries',
      countOne: '{count} project',
      countMany: '{count} projects',
      listLabel: 'Projects carried out',
      placeSeparator: ' and ',
      placeTodo: '[pays à confirmer]',
    },
    countries: {
      co: 'Colombia',
      ma: 'Morocco',
      sn: 'Senegal',
      ci: "Côte d'Ivoire",
      bf: 'Burkina Faso',
      gh: 'Ghana',
      cm: 'Cameroon',
      cd: 'D.R. Congo',
      mg: 'Madagascar',
      in: 'India',
      my: 'Malaysia',
      id: 'Indonesia',
    },
    projects: {
      tamarin: 'Saving the cotton-top tamarin with the Maya nut',
      saloum: "Encouraging women's entrepreneurship in the Saloum Delta",
      argan: 'Safeguarding the Saharan bee with women argan oil producers',
      balanites: 'The balanites supply chain to preserve the Sahelian massif of Korko',
      karite: "Shea and honey to safeguard Africa's large wildlife",
      'kwabre-tanoe': 'The Kwabre-Tanoé transboundary reserve to save 3 African primates from extinction',
      'nord-sud': 'An exemplary North-South partnership',
      'produits-foret': 'Adding value to forest products to improve the incomes of indigenous peoples',
      'cross-river': 'Palm oil to save the Cross River gorilla',
      dja: 'Plant butters to preserve the Dja reserve',
      oku: 'White honey and beeswax: two alternatives to save the Mount Oku forest',
      bonobo: 'Reconciling bonobo conservation and the economic development of local people',
      lemur: 'Supporting local development to save the greater bamboo lemur',
      loris: 'Fighting the extinction of lorises by creating sustainable incomes',
      tigre: 'Saving the Malayan tiger by restoring the Sungai Yu corridor',
      rotin: 'Supporting the sustainable use of rattan on the edge of Lore Lindu National Park',
    },
    followed: {
      titleStrong: 'What we follow',
      titleLight: 'today',
      lead: 'Man & the Environment has focused on long-term commitments, considered necessary to ensure that local communities can truly take ownership of sustainable environmental management programmes. Besides Madagascar, we mainly continue to follow:',
      photoTodo: '[photo à fournir]',
      tanzanieAlt: 'HISA logo, “Protection de la faune sauvage” (wildlife protection), above three elephants in the savannah',
      items: {
        burkina: {
          place: 'Burkina Faso',
          title: 'Elephant corridors',
          text: 'Support for women and young people in the Nazinga-Kaboré Tambi corridor.',
        },
        tanzanie: {
          place: 'Tanzania',
          title: 'Elephant corridors',
          text: 'The first forest shared by people and elephants, created by the French and Tanzanian NGOs HISA and SANA. Our part: helping women and young people in the Gongo corridor to add value to local natural resources that do not compete with elephants.',
        },
        cameroun: {
          place: 'Cameroon',
          title: 'Chimpanzee corridor',
          text: 'Support for women and young people in the Deng Deng – Dja corridor.',
        },
        perou: {
          place: 'Peru',
          title: 'Casitas forests',
          text: 'Adding value to Palo Santo to conserve the forests.',
        },
      },
    },
    cta: {
      titleStrong: 'Supporting our projects',
      titleLight: 'means acting with local communities.',
      text: 'Your donation directly funds action in the field.',
      projects: 'All our projects',
    },
  },

  // TODO traduction : fiches projet encore en français (copie de fr.ts).
  projet: structuredClone(fr.projet),

  // TODO traduction : page « Stages et volontariat » encore en français (copie de fr.ts).
  stages: structuredClone(fr.stages),

  // TODO traduction : page « Entreprises » encore en français (copie de fr.ts).
  entreprises: structuredClone(fr.entreprises),

  // TODO traduction : page « Équipe » encore en partie en français (copie de fr.ts) ;
  // titres des équipes traduits, rôles dans src/data/equipe.ts.
  equipe: {
    ...structuredClone(fr.equipe),
    description:
      'The team in France, the team in Madagascar and the strategic committee of Man & the Environment: field workers and recognised experts.',
    teamFrance: { titleStrong: 'The team', titleLight: 'in France' },
    teamMadagascar: { titleStrong: 'The team', titleLight: 'in Madagascar' },
    experts: {
      ...fr.equipe.experts,
      titleStrong: 'The strategic',
      titleLight: 'committee',
    },
  },

  // TODO traduction : page « L'ONG » encore en partie en français (copie de fr.ts) ;
  // méthode, tableau des filières et frise traduits (décembre 2026), à relire par l'ONG.
  ong: {
    ...structuredClone(fr.ong),
    method: {
      title: 'Our method',
      text: 'Nothing happens without the agreement of the communities. We help them protect, restore and create sustainable incomes through nature-based solutions. Then we measure the impact: we monitor land areas, species and the development of activities.',
    },
    sectors: {
      ...fr.ong.sectors,
      titleStrong: 'Nature-based',
      titleLight: 'solutions',
      lead: 'On each of our sites, the lasting preservation and restoration of biodiversity rely on natural resources that local people add value to.',
      caption: 'Our supply chains and the sites where they operate',
      sectorHeader: 'Supply chain',
      placesHeader: 'Where',
      rows: [
        {
          sector: 'Essential oils and medicinal plants',
          places: 'Vohimana, Ambalakalanoro (saro), Mont-Passot (ylang-ylang)',
        },
        { sector: 'Crafts and raffia', places: 'Vohimana, Ambalakalanoro' },
        { sector: 'Small livestock and beekeeping', places: 'Kollo, Torem, Fohisokina (fish farming)' },
        { sector: 'Shea, balanites, soap, soumbala', places: 'Kollo, Koro, Torem' },
        { sector: 'Shade-grown vanilla', places: 'Ambohidravy' },
        { sector: 'Ecotourism', places: 'Vohimana, Mont-Passot' },
      ],
    },
    history: {
      ...fr.ong.history,
      now: 'today',
      events: [
        {
          title: 'The NGO is born',
          text: 'After leading, for the United Nations, the first project bringing together local communities and private operators around a wild resource, Olivier Behra founds Man & the Environment.',
        },
        {
          title: 'The first community conservation areas',
          text: 'The NGO launches programmes to conserve and add value to natural resources with local communities, for the remarkable forests of Vohimana and Vohibola, which lie outside the protected area system.',
        },
        {
          title: 'Aroma Forest',
          text: 'Creation of the first nature-based social and solidarity enterprise, to export community products (today around fifty employees and incomes for more than {farmers} farmers).',
        },
        {
          title: '3 more sites',
          text: 'The NGO launches actions to involve local communities in conserving the biodiversity of the Ambalakalanoro, Ambohidravy and Mont-Passot (Nosy Be) sites.',
        },
        {
          title: 'Man & Nature',
          text: 'The programme helps other local NGOs run supply chains: more than {projects} projects are launched in {countries} tropical countries.',
        },
        {
          title: 'Management models for resilience',
          text: 'Launch of in-depth work on local management of natural resources that improves the living conditions of local people, makes them resilient and motivates them to preserve biodiversity.',
        },
        {
          title: 'Vohimana protected',
          text: "The forest once said to be doomed joins Madagascar's official list of new protected areas.",
        },
      ],
    },
  },

  // TODO traduction : page « Partenaires et bailleurs » traduite en décembre 2026, à valider par l'ONG.
  partenaires: {
    title: 'Partners and funders',
    description:
      'Funders, researchers, companies and associations: the partners who move the programs of Man & the Environment forward in Madagascar and Burkina Faso.',
    hero: {
      titleStrong: 'They act',
      titleLight: 'alongside us.',
      lead: 'Funders, researchers, companies and associations: our programs move forward thanks to partners who share one conviction, protecting nature with those who live from it.',
      become: 'Become a partner',
      list: 'See our partners',
      imageAlt: 'A black-and-white ruffed lemur in the canopy',
    },
    ways: {
      titleStrong: 'Three ways',
      titleLight: 'to work together',
      cards: [
        {
          title: 'Fund a project',
          text: 'Funders and foundations help finance a project over several years: protecting a forest, replanting trees, equipping patrol teams. We share our expertise and build a lasting relationship.',
        },
        {
          title: 'Lead research',
          text: 'Together, we survey species, study plants and measure the impact of our work in the field.',
        },
        {
          title: 'Develop supply chains',
          text: 'Our partners directly support and add value to local products, such as essential oils, which sustain villages without encroaching on ecosystems.',
        },
      ],
    },
    list: {
      titleStrong: 'Our partners',
      titleLight: 'and funders',
      lead: 'Foundations, institutions, researchers, companies and associations: they support our work in the field.',
      filtersLabel: 'Filter by type of partner',
      all: 'All',
      countOne: '{count} partner',
      countMany: '{count} partners',
      sitesLabel: 'Location:',
      website: 'Website',
      newTab: '(new tab)',
      websiteOf: 'of {name}',
      join: {
        title: 'Your organization here?',
        text: "Foundation, company or laboratory: let's build a partnership around a site or a project.",
        link: 'Become a partner',
      },
    },
    types: {
      bailleurs: 'Funders and foundations',
      entreprises: 'Companies',
      recherche: 'Research',
      institutions: 'Institutions',
      associations: 'Associations and local partners',
    },
    featured: {
      eyebrow: 'Featured partnership',
      titleStrong: 'Ambalakalanoro,',
      titleLight: 'a pilot program',
      text: 'In western Madagascar, together with a growing number of scientific partners, we run a program that involves local communities and companies in restoring biodiversity. The goal: a model that can be replicated elsewhere.',
      imageAlt: 'The Ambalakalanoro cirque and its forest',
      link: 'Discover the site',
    },
    cta: {
      titleStrong: 'Become a partner,',
      titleLight: "let's talk.",
      text: 'Financial or skills-based sponsorship, the Net Positive Impact program, research partnerships: we build each partnership with you.',
      write: 'Write to us',
    },
  },

  // TODO traduction : page « Faire un don » encore en français (copie de fr.ts).
  don: structuredClone(fr.don),

  // TODO traduction : page « Mentions légales » encore en français (copie de fr.ts).
  mentionsLegales: structuredClone(fr.mentionsLegales),

  // TODO traduction : page « Confidentialité » encore en français (copie de fr.ts).
  confidentialite: structuredClone(fr.confidentialite),

  // TODO traduction : page « Galerie photos » encore en français (copie de fr.ts).
  galerie: structuredClone(fr.galerie),

  // TODO traduction : page « Rapports et études » encore en français (copie de fr.ts).
  rapports: structuredClone(fr.rapports),

  // TODO traduction : page « Contact » encore en français (copie de fr.ts).
  contact: structuredClone(fr.contact),

  // TODO traduction : page « Particuliers » encore en français (copie de fr.ts).
  particuliers: structuredClone(fr.particuliers),

  notFound: {
    title: 'Page not found',
    description: 'This page does not exist or has moved.',
    eyebrow: 'Error 404',
    titleStrong: 'This page',
    titleLight: 'cannot be found.',
    text: 'The link may be out of date, or the address may contain a typo. Start again from the home page or one of the pages below.',
    home: 'Back to the home page',
    linksTitle: 'Useful pages',
    links: {
      projets: { title: 'Our projects', text: 'Conservation, reforestation, health, aromatic plants: our work in the field.' },
      don: { title: 'Donate', text: 'Support communities and forests in Madagascar and Burkina Faso.' },
      contact: { title: 'Contact', text: 'A question, or a broken link to report? Write to us.' },
    },
  },

  serverError: {
    title: 'Server error',
    description: 'The site is having a temporary problem.',
    eyebrow: 'Server error',
    titleStrong: 'The site is having',
    titleLight: 'a problem.',
    text: 'This is not your fault: our server is not responding properly right now. Please try again in a few minutes.',
    retry: 'Try again',
    home: 'Back to the home page',
    contact: 'If the problem persists, write to us at ',
  },
};

export default en;
