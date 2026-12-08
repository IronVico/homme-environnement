/**
 * Données structurées (JSON-LD schema.org) de l'accueil : l'ONG (type NGO) et le site (WebSite).
 * Google s'en sert pour le nom du site affiché dans les résultats, le panneau de l'organisation
 * et le logo. Valeurs reprises des données du site (mentions légales, contact, réseaux sociaux) :
 * les mettre à jour là-bas, pas ici. Vérification : https://search.google.com/test/rich-results
 */
import { languages, t, type Lang } from '../i18n';
import { PUBLISHER } from '../data/mentions-legales';
import { CONTACT_EMAIL, SOCIAL_URLS } from '../data/navigation';

/** Adresse « rue, code postal ville, pays » des mentions légales, en champs schema.org. */
function postalAddress(address: string | null) {
  const match = address?.match(/^(.+), (\d{5}) (.+), France$/);
  if (!match) return undefined;
  return {
    '@type': 'PostalAddress',
    streetAddress: match[1],
    postalCode: match[2],
    addressLocality: match[3],
    addressCountry: 'FR',
  };
}

/**
 * Mêmes nom, URL et identifiant sur l'accueil FR et EN : Google ne retient qu'un nom de site par
 * domaine, celui de la page d'accueil racine. Le nom anglais est donné en nom alternatif ; seule
 * la description suit la langue de la page.
 */
export function homeStructuredData(lang: Lang, site: URL) {
  const name = t('fr').meta.siteName;
  // Nom anglais (« Man & the Environment ») et graphie sans esperluette, celle de l'ancien site.
  const alternateName = [
    ...(Object.keys(languages) as Lang[]).filter((code) => code !== 'fr').map((code) => t(code).meta.siteName),
    "L'Homme et l'Environnement",
  ];
  const url = new URL('/', site).href;
  const orgId = `${url}#organisation`;

  // Comptes confirmés par l'ONG (une URL « # » n'est pas encore fournie).
  const sameAs = Object.values(SOCIAL_URLS).filter((link): link is string => link !== null);

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      '@id': orgId,
      name,
      alternateName,
      url,
      logo: new URL('/icon-512.png', site).href,
      description: t(lang).meta.homeDescription,
      foundingDate: '1993',
      email: CONTACT_EMAIL,
      address: postalAddress(PUBLISHER.headOffice),
      areaServed: [
        { '@type': 'Country', name: 'Madagascar' },
        { '@type': 'Country', name: 'Burkina Faso' },
      ],
      sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${url}#site`,
      name,
      alternateName,
      url,
      inLanguage: Object.keys(languages),
      publisher: { '@id': orgId },
    },
  ];
}
