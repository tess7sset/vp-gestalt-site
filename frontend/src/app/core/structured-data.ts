import { SITE_URL } from './seo';
import { SITE_INFO } from './site-info';

const [postalCode, ...cityWords] = SITE_INFO.address.postalCity.split(' ');
const addressLocality = cityWords.join(' ');

/**
 * Données structurées Schema.org (JSON-LD), injectées une fois par App via
 * SeoService.setJsonLd — décrit le cabinet et sa praticienne pour les moteurs
 * de recherche et les IA génératives (Google, ChatGPT, Perplexity…).
 *
 * Type "ProfessionalService" (et non "MedicalBusiness") : la Gestalt-thérapie
 * ne pose pas de diagnostic médical, cf. la mention légale du site elle-même.
 */
export const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#cabinet`,
      name: `${SITE_INFO.name} — ${SITE_INFO.role}`,
      description:
        "Cabinet de Gestalt-thérapie à Lyon 9 (quartier Valmy), au cabinet ou en téléconsultation.",
      url: SITE_URL,
      telephone: SITE_INFO.phone,
      email: SITE_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_INFO.address.street,
        postalCode,
        addressLocality,
        addressCountry: 'FR',
      },
      areaServed: addressLocality,
      priceRange: SITE_INFO.session.price,
      founder: { '@id': `${SITE_URL}/#valerie` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#valerie`,
      name: SITE_INFO.name,
      jobTitle: SITE_INFO.role,
      email: SITE_INFO.email,
      telephone: SITE_INFO.phone,
      worksFor: { '@id': `${SITE_URL}/#cabinet` },
      alumniOf: SITE_INFO.school,
      url: `${SITE_URL}/qui-suis-je`,
      sameAs: Object.values(SITE_INFO.social),
    },
  ],
} as const;
