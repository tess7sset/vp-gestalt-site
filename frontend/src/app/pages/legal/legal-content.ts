import { SITE_INFO } from '../../core/site-info';
import { defineContent } from '../../shared/content';

const { name, role, address, phone, email, legal } = SITE_INFO;

export const LEGAL_CONTENT = defineContent({
  head: { eyebrow: 'Informations légales', heading: 'Mentions légales & confidentialité' },

  mentions: {
    title: 'Mentions légales',
    items: [
      { label: 'Éditrice du site :', text: `${name}, ${role} (micro-entreprise)` },
      { label: 'Adresse :', text: `${address.street}, ${address.postalCity}` },
      { label: 'Contact :', text: `${phone} · __${email}__` },
      { label: 'SIRET :', text: `__${legal.siretPlaceholder}__` },
      { label: 'Directrice de la publication :', text: name },
      { label: 'Hébergeur :', text: legal.host },
    ],
  },

  privacy: {
    title: 'Politique de confidentialité (RGPD)',
    items: [
      'Les données recueillies via le formulaire de contact (nom, e-mail, téléphone, message) servent uniquement à répondre à votre demande.',
      'Elles ne sont ni cédées ni vendues à des tiers.',
      `Elles sont conservées __${legal.retentionPlaceholder}__ puis supprimées.`,
      `Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données en écrivant à __${email}__.`,
    ],
  },

  back: "← Retour à l'accueil",
});
