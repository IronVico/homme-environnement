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
    homeTitle: 'Man & the Environment | NGO in Madagascar and Burkina Faso',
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
    manageCookies: 'Manage cookies',
    sitemap: 'Site map',
    social: 'Social media',
    socialLinkedin: 'Man & the Environment on LinkedIn',
    socialFacebook: 'Man & the Environment on Facebook',
    footerPitch: 'Preserving biodiversity by supporting the development of local communities, since 1993.',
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
      { title: 'Our projects', links: ['Conservation', 'Restoration', 'Health', 'Aromatic plants', 'All projects'] },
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
    statIllustrations: [
      '30 lines, one for each year in the field',
      '5 dots in a circle, one for each site',
      '5 dots, each representing 1,000 hectares',
      'Growing bars for the number of trees planted',
      'Two figures, for the people supported',
    ],
    approach: {
      ...fr.home.approach,
      titleStrong: 'Our approach:',
      titleLight: 'nature, development and people, together',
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
    newsletter: {
      titleStrong: 'News from the field,',
      titleLight: 'a few times a year',
      text: 'Project monitoring and results, volunteer departures, protected species, partner visits…',
    },
  },

  // TODO traduction : page Madagascar traduite, à relire par l'ONG.
  madagascar: {
    title: 'Madagascar',
    description:
      'Man & the Environment created several protected areas in Madagascar: 5 sites, exceptionally rich in endemic species, managed with local communities.',
    hero: {
      titleStrong: 'Madagascar,',
      titleLight: 'a land of life and of the future',
      lead: 'Man & the Environment created several areas that were not protected, despite their exceptional wealth of endemic species. Today, several projects are being handed over to local stakeholders: proof that the biodiversity, economy and empowerment approach works.',
      cta: 'Discover our {count} sites',
      imageAlt: 'Aerial view of forests and mangroves by the sea, Madagascar',
    },
    statsLabel: 'Madagascar in figures',
    stats: [
      {
        unit: 'ha',
        text: 'protected across 5 sites, from rainforest to mangroves.',
        illustrationLabel: 'Protected area',
      },
      {
        unit: undefined,
        text: 'direct beneficiaries of our work, out of about 5,700 inhabitants.',
        illustrationLabel: 'Share of inhabitants who benefit',
      },
      {
        unit: undefined,
        text: 'threatened animal species found on our sites.',
        illustrationLabel: 'Threatened species',
      },
    ],
    sites: {
      titleStrong: 'Our {count} sites',
      titleLight: 'in Madagascar',
      lead: 'Forests unique in the world, protected with the local communities who live from them. Choose a site on the map.',
      figuresMissing: '[Figures to be provided]',
      hectares: 'ha',
      link: 'See the site',
      map: {
        label: 'Map of our sites in Madagascar',
        capital: 'Antananarivo',
        channel: 'Mozambique Channel',
        ocean: 'Indian Ocean',
        north: 'N',
      },
    },
    projects: {
      titleStrong: 'Our projects',
      titleLight: 'in Madagascar',
      lead: 'Each project combines nature protection and income for communities, on one or more of our sites.',
    },
    cta: {
      titleStrong: 'Supporting Madagascar',
      titleLight: 'means protecting species found nowhere else',
      text: 'Your donation directly funds the work on our sites.',
      field: 'Visit the field',
    },
  },

  // TODO traduction : page Burkina Faso traduite, à relire par l'ONG.
  burkina: {
    title: 'Burkina Faso',
    description:
      'In southern Burkina Faso, Man & the Environment has supported the women of three villages, Kollo, Torem and Koro, since 2011, and protects with them the elephant corridor between Kaboré Tambi and Nazinga.',
    hero: {
      titleStrong: 'Burkina Faso,',
      titleLight: 'women and elephants at the heart of the project',
      lead: 'In southern Burkina Faso, since 2011 we have supported the women of three villages who live from the fruits of their ecosystem. By supporting them in a sustainable approach, we also protect the corridor used by elephants, a route already altered by human activity.',
      cta: 'Discover our work',
      imageAlt: 'A herd of elephants crosses a red dirt track, Burkina Faso',
    },
    statsLabel: 'Burkina Faso in figures',
    stats: {
      corridor: { unit: 'ha', text: 'of natural corridor, over {km} km.' },
      villages: { text: 'villages supported: Kollo, Torem and Koro, in the municipality of Guiaro.' },
      women: { text: 'women active in Kollo and Torem.' },
    },
    villages: {
      titleStrong: 'Three villages,',
      titleLight: 'in the municipality of Guiaro',
      items: [
        {
          name: 'Kollo',
          title: "Shea soap and the Women's House",
          text: "25 women turn shea butter into soap. They have a Women's House where they meet, produce, store and sell. Each of them was also given hens to start a small poultry farm. Next step: reviving the vegetable garden.",
        },
        {
          name: 'Torem',
          title: 'Soumbala and honey',
          text: '20 women produce soumbala, a traditional condiment sold as far as Ouagadougou. Seven of them are beekeepers and look after 21 hives. Honey is in high demand: almost every woman in the group wants to be trained.',
        },
        {
          name: 'Koro',
          title: 'Balanites products',
          text: 'The women of Koro make oil, soap and juice from the fruit of the balanites, a typical savannah tree. They have a mill and grow a moringa garden.',
        },
      ],
      pin: 'Guiaro',
    },
    corridor: {
      eyebrow: 'The corridor',
      titleStrong: 'A vital passage',
      titleLight: 'between two protected areas',
      paragraphs: [
        'In southern Burkina Faso, in the province of Nahouri, 4,500 hectares of wooded savannah link Kaboré Tambi National Park to Nazinga. Elephants use it to move from one area to the other.',
        'The corridor is covered with shea and other useful trees. Elephants eat their leaves. The women of the nearby villages harvest their fruit.',
        'But the corridor is shrinking. Cotton farming drives people to cut down trees to extend their fields. In similar corridors in neighbouring Ghana, recent studies show that advancing crops, grazing and noise force elephants to change their routes.',
      ],
      sources: 'Sources: CIFOR-ICRAF, 2024; J. K. Binlinla, Pachyderm no. 63, 2022.',
    },
    approach: {
      eyebrow: 'Our approach',
      titleStrong: 'Trees worth more',
      titleLight: 'standing than cut down',
      paragraphs: [
        'For the women of Kollo, Torem and Koro, savannah trees are a resource: from them they make shea butter and soap, soumbala, honey and balanites oil. Every activity that brings them an income is a reason to keep the trees standing, and so to preserve the elephants’ passage.',
        'We support them in this: training, equipment, finding buyers. This is our Net Positive Impact approach: helping those who protect nature to make a better living from it.',
      ],
    },
    people: {
      titleStrong: 'The people',
      titleLight: 'behind the site',
      lead: 'The women of the villages lead the activities. We stand by them, with Ga Mo Wigna.',
      items: [
        { name: 'The Kollo soap-making group', role: '25 women who turn shea into soap' },
        { name: 'The Torem soumbala group', role: '20 women, including 7 beekeepers' },
        { name: 'The women of Koro', role: 'Balanites oil, soap and juice' },
        { name: 'Ga Mo Wigna', role: 'The Burkinabe NGO that has supported the groups day to day since 2011' },
        { name: 'Bernadette Sebego', role: 'Field coordinator' },
      ],
    },
    projects: {
      titleStrong: 'Our projects',
      titleLight: 'in Burkina Faso',
      caption: 'Projects carried out in Burkina Faso, what is done there and in which villages',
      columns: { project: 'Project', what: 'What happens in Burkina Faso', villages: 'Villages' },
      rows: [
        {
          project: 'produits-savane',
          what: 'The women turn shea into soap, néré into soumbala and balanites fruit into oil, soap and juice',
          villages: 'Kollo, Torem, Koro',
        },
        {
          project: 'apiculture-elevage',
          what: '7 beekeepers look after 21 hives; the women of Kollo have started a small poultry farm',
          villages: 'Torem (honey), Kollo (hens)',
        },
        {
          project: 'agroforesterie',
          what: 'Moringa garden; vegetable garden to be revived',
          villages: 'Koro, Kollo',
        },
        {
          project: 'huiles-essentielles',
          what: 'The local team has mastered lemongrass distillation; the plantations need to be revived',
          villages: 'Kollo',
        },
        {
          project: 'corridors-ecologiques',
          what: 'By living from savannah trees, the women have every reason to protect them, and with them the elephants’ passage between Kaboré Tambi and Nazinga',
          villages: 'All 3 villages',
        },
        {
          project: 'education-environnementale',
          what: '“Meet the elephants” trip to Nazinga for 48 pupils (March 2025); training for the groups',
          villages: '3 villages',
        },
      ],
    },
    sites: {
      map: {
        label: 'Map of Burkina Faso: the municipality of Guiaro, home to Kollo, Torem and Koro',
        capital: 'Ouagadougou',
        north: 'N',
        neighbours: ['Mali', 'Niger', 'Ghana', "Côte d'Ivoire", 'Togo', 'Benin'],
        note: 'Approximate position, to be confirmed.',
      },
    },
    cta: {
      titleStrong: 'Help the women of Kollo, Torem and Koro',
      titleLight: 'go further',
      text: 'The women have expressed their needs themselves. Help us make their activities last, to protect this corridor that West African elephant populations depend on.',
      projects: 'All our projects',
    },
  },

  projectCard: {
    link: 'See the project',
    sitesLabel: 'Sites',
  },

  // TODO traduction : gabarit des fiches site traduit, à relire par l'ONG.
  site: {
    title: '{name}, Madagascar',
    country: 'Madagascar',
    missing: '[to be provided]',
    photoMissing: '[Photo to be provided]',
    donate: 'Support {name}',
    field: 'Visit the field',
    statsLabel: '{name} in figures',
    units: {
      hectares: 'ha',
      naturalForest: 'ha',
      mangrove: 'ha',
      conservationArea: 'ha',
      reforested: 'ha',
      years: 'years',
    } as Partial<Record<string, string>>,
    defaultFigures: [
      { key: 'hectares', text: 'protected on the site.' },
      { key: 'years', text: 'on the site.' },
      { key: 'beneficiaries', text: 'direct beneficiaries.' },
    ],
    storyMissing: { titleStrong: 'The story', titleLight: 'of the site' },
    presentation: 'Download the site presentation',
    location: 'Location',
    habitat: 'Habitat',
    status: 'Status',
    mapLabel: 'Map of Madagascar: {name} ({region}), among our other sites',
    species: {
      titleStrong: 'The species',
      titleLight: 'we protect',
      status: {
        CR: 'Critically Endangered · IUCN CR',
        EN: 'Endangered · IUCN EN',
        VU: 'Vulnerable · IUCN VU',
        NT: 'Near Threatened · IUCN NT',
        LC: 'Least Concern · IUCN LC',
        endemique: 'Endemic',
      },
    },
    actions: {
      titleStrong: 'The work we support',
      titleLight: 'in {name}',
    },
    people: {
      titleStrong: 'The people',
      titleLight: 'behind {name}',
      partners: 'Site partners',
      newTab: '(new tab)',
    },
    cta: {
      titleStrong: 'Supporting {name}',
      titleLight: 'means protecting species found nowhere else',
      text: 'Your donation directly funds the work on the site.',
    },
    nav: {
      label: 'Other sites',
      all: 'All our sites in Madagascar',
      next: 'Next site: {name}',
    },
    burkina: {
      title: '{name}, Burkina Faso',
      country: 'Burkina Faso',
      mapLabel: 'Map of Burkina Faso: {name} ({region})',
      heroActions: 'Our work on the site',
      projects: 'All our projects',
      species: {
        titleStrong: 'Wildlife and plants',
        titleLight: 'of the site',
      },
      nav: {
        all: 'Burkina Faso',
        other: 'Our sites in Madagascar',
      },
    },
  },

  // TODO traduction : page « Nos projets » traduite, à relire par l'ONG.
  projets: {
    title: 'Our projects',
    description:
      'Protecting nature and providing income for local people: the projects of Man & the Environment, carried out with local communities in Madagascar and Burkina Faso.',
    hero: {
      titleStrong: 'Our projects,',
      titleLight: 'led by communities',
      lead: 'On each of our sites, it is local people who protect the forest, replant trees and create their own activities. We support them directly, in Madagascar and Burkina Faso.',
      imageAlt: 'Villagers meeting under a tree, village of Kollo, Burkina Faso',
    },
    model: {
      titleStrong: 'One model,',
      titleLight: 'many sites',
      text: 'Our methods were born in Vohimana. The communities of our other sites have adapted them to their own land, in Madagascar and in Burkina Faso.',
      label: 'Our projects in figures',
      projects: 'projects.',
      multiSite: 'carried out on at least two sites.',
      shared: 'models shared between Madagascar and Burkina Faso.',
    },
    list: {
      titleStrong: 'All our projects',
      titleLight: 'in the field',
      countOne: '{count} project',
      countMany: '{count} projects',
      filterTheme: 'Filter by category',
      filterCountry: 'Filter by country',
      allThemes: 'All projects',
      allCountries: 'All countries',
      empty: 'No project matches this filter.',
      sitesLabel: 'Sites',
    },
    themes: {
      conservation: 'Conservation',
      restauration: 'Restoration',
      filieres: 'Sustainable livelihoods',
      sante: 'Health',
      education: 'Education',
    },
    countries: {
      madagascar: 'Madagascar',
      'burkina-faso': 'Burkina Faso',
    },
    // TODO traduction : à relire par l'ONG.
    more: {
      text: 'From 2010 to 2019, we also supported other projects around the world.',
      link: 'Other supported projects',
    },
    cta: {
      titleStrong: 'Come and see our projects',
      titleLight: 'in the field',
      text: 'Eco-volunteering, stays and visits: discover the projects with the local teams, or support them with a donation.',
      field: 'Visit the field',
    },
  },

  // TODO traduction : page « Autres projets soutenus » traduite, à relire par l'ONG.
  autresProjets: {
    title: 'Other supported projects',
    description:
      'From 2010 to 2019, Man & the Environment developed biodiversity conservation projects around the world, with local communities and private companies.',
    hero: {
      titleStrong: 'Other supported projects,',
      titleLight: 'all over the world',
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
      titleLight: 'means acting with local communities',
      text: 'Your donation directly funds action in the field.',
      projects: 'All our projects',
    },
  },

  // TODO traduction : gabarit des fiches projet traduit, à relire par l'ONG.
  projet: {
    missing: '[to be provided]',
    photoMissing: '[Photo to be provided]',
    donate: 'Support this project',
    site: 'The {name} site',
    statsLabel: 'The project in figures',
    defaultFigures: {
      sitesOne: 'site where the project is carried out.',
      sitesMany: 'sites where the project is carried out.',
      beneficiaries: 'direct beneficiaries.',
      start: 'year the project started.',
    },
    story: {
      eyebrow: 'The project',
      missingTitle: '[Title to be provided]',
    },
    steps: { titleStrong: 'How', titleLight: 'it works' },
    where: {
      titleStrong: 'Where',
      titleLight: 'the project takes place',
      leadOne: 'The project is carried out on one of our sites.',
      leadMany: 'The project is carried out on {count} of our sites.',
      all: {
        madagascar: 'See all our sites in Madagascar',
        'burkina-faso': 'See our work in Burkina Faso',
      },
    },
    partners: {
      title: 'Project partners',
      newTab: '(new tab)',
    },
    others: {
      titleStrong: 'Related',
      titleLight: 'projects',
      all: 'All projects',
    },
    cta: {
      titleStrong: 'Supporting this project',
      titleLight: 'means acting with communities',
      text: 'Your donation directly funds the project’s work in the field.',
    },
    field: 'Visit the field',
  },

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

  // TODO traduction : page « L'ONG » traduite (décembre 2026), à relire par l'ONG.
  ong: {
    ...structuredClone(fr.ong),
    title: 'The NGO',
    description:
      'Since {founded}, Man & the Environment has involved local communities and companies in preserving biodiversity, in Madagascar and beyond: our approach, our sites and our history.',
    hero: {
      titleStrong: 'Protecting nature',
      titleLight: 'with those who live from it',
      lead: 'Since {founded}, Man & the Environment has designed programmes that bring local communities and economic development together to preserve biodiversity, in Africa and beyond.',
      imageAlt: 'Women with their baskets of ylang-ylang flowers in the Mont-Passot plantations',
      history: 'Our history',
      team: 'Our team',
    },
    statsLabel: 'The NGO in figures',
    stats: [
      'threatened species protected in our sanctuaries, {critical} of them critically endangered.',
      'farmers supported (mostly women), through nature-based supply chains.',
      'trees planted in Vohimana to restore degraded areas.',
      'sites managed in Africa, each with its own supply chain.',
      'projects supported in {countries} tropical countries through the Man & Nature programme.',
      "Vohimana joins the official list of Madagascar's new protected areas.",
    ],
    approach: {
      titleStrong: 'Our approach,',
      titleLight: 'three levers',
      lead: 'Preserving biodiversity only works in the long run if it provides a living for those around it.',
      cards: [
        {
          title: 'Sanctuaries created with local people',
          text: 'Outside the existing protected area system, we have created sanctuaries for more than {species} threatened species, managed with the communities who live there.',
        },
        {
          title: 'Nature-based solutions',
          text: 'We involve companies from various industries (cosmetics, perfumery, fashion, personal care…) so that the standing forest keeps sustaining a lasting economy for the farmers who protect it.',
        },
        {
          title: 'Applied research',
          text: 'With national and international institutions, we test replicable models that serve the Global Biodiversity Framework and resilience to climate change.',
        },
      ],
    },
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
      map: {
        title: 'All our sites on the map',
        text: 'Land areas, species and projects of each site, in Madagascar and Burkina Faso.',
        link: 'See the map',
      },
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
      titleStrong: 'Our history,',
      titleLight: 'in the field since 1993',
      imageAlt: 'A waterfall in the Vohimana forest',
      quote: 'When I saw this landscape, I knew this was where the Vohimana base had to be.',
      quoteAuthor: 'Olivier Behra, founder',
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
    models: {
      ...fr.ong.models,
      titleStrong: 'Models',
      titleLight: 'to replicate',
      paragraphs: [
        'The Kunming-Montreal Global Biodiversity Framework sets the course. We now need to build on what works to extend the involvement of local communities and companies in restoring biodiversity.',
        'This is the purpose of the Ambalakalanoro pilot programme in western Madagascar, which we run with a growing number of scientific partners.',
      ],
      partners: 'Our research partners',
      newTab: '(new tab)',
      allPartners: 'All our partners and funders',
    },
    cta: {
      titleStrong: 'Solutions',
      titleLight: 'lie within the living world',
      text: 'Support our programmes with a donation, or come and discover them in the field with our teams.',
      field: 'Visit the field',
    },
  },

  // TODO traduction : page « Partenaires et bailleurs » traduite en décembre 2026, à valider par l'ONG.
  partenaires: {
    title: 'Partners and funders',
    description:
      'Funders, researchers, companies and associations: the partners who move the programs of Man & the Environment forward in Madagascar and Burkina Faso.',
    hero: {
      titleStrong: 'They act',
      titleLight: 'alongside us',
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
        title: 'And you?',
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
      titleLight: "let's talk",
      text: 'Financial or skills-based sponsorship, the Net Positive Impact program, research partnerships: we build each collaboration with you.',
      write: 'Write to us',
    },
  },

  // TODO traduction : page « Faire un don » encore en français (copie de fr.ts), sauf le bandeau
  // des chiffres au-dessus du formulaire, dont les textes viennent de chiffres-accueil.json.
  don: {
    ...structuredClone(fr.don),
    recent: { ...fr.don.recent, factsLabel: "L'Homme & l'Environnement in figures" },
  },

  // TODO traduction : page « Mentions légales » encore en français (copie de fr.ts).
  mentionsLegales: structuredClone(fr.mentionsLegales),

  // TODO traduction : page « Confidentialité » encore en français (copie de fr.ts).
  confidentialite: structuredClone(fr.confidentialite),

  // TODO traduction : page « Galerie photos » encore en français (copie de fr.ts).
  galerie: structuredClone(fr.galerie),

  // TODO traduction : textes de la page « Rapports et études » à valider par l'ONG.
  rapports: {
    title: 'Reports and studies',
    description:
      'Annual reports, accounts, scientific studies and site presentations from Man & the Environment, to read online or download as PDF.',
    hero: {
      titleStrong: 'Our reports,',
      titleLight: 'in full transparency',
      lead: 'Activity reports, accounts, scientific studies and presentations of our sites: the documents that account for our work in Madagascar and Burkina Faso, free to download.',
    },
    types: {
      annuel: 'Annual report',
      financier: 'Financial report',
      etude: 'Scientific study',
      site: 'Site presentation',
    },
    typesPlural: {
      annuel: 'Annual reports',
      financier: 'Financial reports',
      etude: 'Scientific studies',
      site: 'Site presentations',
    },
    formats: {
      fr: 'PDF in French',
      'fr-en': 'PDF in French and English',
    },
    featured: {
      badge: 'Featured',
      coverLabel: 'Cover of the {title} (placeholder)',
      coverAlt: 'Cover of the {title}',
      coverTodo: '[cover to come]',
      coverRegions: 'Madagascar · Burkina Faso',
      published: 'Published in {date}',
      pages: '{count} pages',
      read: 'Read online',
      download: 'Download the PDF',
      downloadHidden: ': {title} ({format})',
    },
    todo: {
      size: '[size to come]',
      pages: '[page count to come]',
      date: '[date to come]',
      year: '[year to come]',
      document: '[to come]',
      file: '[PDF to come]',
    },
    list: {
      titleStrong: 'All our documents',
      titleLight: 'to download',
      lead: 'Filter by document type. All files are in PDF format.',
      countOne: '{count} document',
      countMany: '{count} documents',
      filtersLabel: 'Filter by document type',
      all: 'All',
      download: 'Download',
      downloadLabel: 'Download: {title} ({format})',
      format: '{format}, {size}',
      empty: 'No document for this filter.',
    },
    reader: {
      position: 'Page {index} / {count}',
      positionLong: 'Page {index} of {count}',
      pagesLabel: 'Document pages',
      pageButton: 'Page {index}',
      zoomOut: 'Zoom out',
      zoomIn: 'Zoom in',
      zoomLevel: 'Zoom',
      fullscreen: 'Full screen',
      exitFullscreen: 'Exit full screen',
      download: 'Download',
      downloadHidden: 'the PDF',
      pageRegion: 'Displayed page',
      close: 'Close the reader',
      previous: 'Previous page',
      next: 'Next page',
      loading: 'Loading the document…',
      error: 'The document could not be displayed. You can download it.',
      newTab: '(new tab)',
    },
    cta: {
      titleStrong: 'Looking for',
      titleLight: 'a document?',
      text: 'An older report, a study quoted on our pages or data for a research project: write to us and we will point you to the right document.',
      contact: 'Contact us',
    },
  },

  // TODO traduction : page « Contact » encore en français (copie de fr.ts).
  contact: structuredClone(fr.contact),

  // TODO traduction : page « Particuliers » encore en français (copie de fr.ts).
  particuliers: structuredClone(fr.particuliers),

  consent: {
    title: 'Audience measurement',
    text: 'With your consent, we use Google Analytics to measure traffic on the site, with no advertising cookies. You can change your mind at any time with “Manage cookies” at the bottom of the page. ',
    privacyLink: 'Privacy policy',
    refuse: 'Refuse',
    accept: 'Accept',
    close: 'Close and refuse',
    currentGranted: 'Your current choice: accepted.',
    currentDenied: 'Your current choice: refused.',
  },

  notFound: {
    title: 'Page not found',
    description: 'This page does not exist or has moved.',
    eyebrow: 'Error 404',
    titleStrong: 'This page',
    titleLight: 'cannot be found',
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
    titleLight: 'a problem',
    text: 'This is not your fault: our server is not responding properly right now. Please try again in a few minutes.',
    retry: 'Try again',
    home: 'Back to the home page',
    contact: 'If the problem persists, write to us at ',
  },
};

export default en;
