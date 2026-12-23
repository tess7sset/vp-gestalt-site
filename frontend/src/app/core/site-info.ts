/**
 * Informations du cabinet, centralisées ici (source unique de vérité).
 * Le SIRET sera à renseigner dès sa réception.
 */
export const SITE_INFO = {
  name: 'Valérie Petoton',
  role: 'Gestalt-praticienne',
  initials: 'VP',

  phone: '06 98 22 36 70',
  phoneHref: 'tel:0698223670',

  email: 'petoton.valerie@gestalt-lyon.com',
  emailPlaceholder: 'petoton.valerie@gestalt-lyon.com',

  address: {
    street: '16 rue Cottin',
    postalCity: '69009 Lyon',
    area: 'quartier Valmy',
    access:
      'Métro D - arrêt Valmy (5 min à pied)\nBus31, 45, 90, 102, 105, 119 | C14\nParking à proximité - Place Alfred de Vanderpol',
  },

  session: {
    duration: '45 minutes',
    price: '70 €',
    frequency: 'en moyenne une séance tous les 15 jours',
  },

  /** Réseaux sociaux : icônes (SocialLinks) et données structurées (sameAs). */
  social: {
    instagram: 'https://www.instagram.com/psygestaltlyon/',
    linkedin: 'https://www.linkedin.com/in/valeriepetoton/',
    facebook: 'https://www.facebook.com/profile.php?id=61595336193539',
  },

  school: 'IFAS – École Humaniste de Gestalt',

  /** Champs administratifs à compléter pour les mentions légales. */
  legal: {
    siretPlaceholder: 'en cours d’attribution',
    hoursPlaceholder: 'lun. – ven. 9h – 19h',
    retentionPlaceholder: '2 ans',
    certificationPlaceholder:
      'En tant que Gestalt-praticienne, je suis soumise au code de déontologie de l\'École Humaniste de Gestalt et à l\'obligation de supervision',
    host: 'IONOS SARL · 7 place de la Gare, BP 70109, 57200 Sarreguemines Cedex, France · 0970 808 911 · www.ionos.fr',
  },
} as const;
