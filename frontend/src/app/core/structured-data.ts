import { SITE_URL } from './seo';
import { SITE_INFO } from './site-info';

/**
 * Données structurées Schema.org (JSON-LD), injectées une fois par App via
 * SeoService.setJsonLd — décrit l'activité et sa praticienne pour les moteurs
 * de recherche et les IA génératives (Google, ChatGPT, Perplexity…).
 *
 * Type "ProfessionalService" (et non "MedicalBusiness") : la Gestalt-thérapie
 * ne pose pas de diagnostic médical, cf. la mention légale du site elle-même.
 * Séances uniquement en téléconsultation : pas d'adresse physique publiée.
 */
export const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#service`,
      name: `${SITE_INFO.name}, ${SITE_INFO.role}`,
      description: 'Accompagnement en Gestalt-thérapie en téléconsultation (visioconférence).',
      url: SITE_URL,
      telephone: SITE_INFO.phone,
      email: SITE_INFO.email,
      areaServed: { '@type': 'Country', name: 'France' },
      availableChannel: {
        '@type': 'ServiceChannel',
        name: 'Téléconsultation',
        serviceUrl: `${SITE_URL}/contact`,
      },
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
      worksFor: { '@id': `${SITE_URL}/#service` },
      alumniOf: SITE_INFO.school,
      url: `${SITE_URL}/`,
      sameAs: Object.values(SITE_INFO.social),
    },
  ],
} as const;
