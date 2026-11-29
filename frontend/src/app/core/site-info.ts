/**
 * Informations du cabinet, centralisées ici (source unique de vérité).
 * Les champs entre crochets restent à compléter par Valérie.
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
  },

  session: {
    duration: '45 minutes',
    price: '70 €',
    frequency: 'en moyenne une séance tous les 15 jours',
  },

  school: 'IFAS – École Humaniste de Gestalt',

  /** Champs administratifs à compléter pour les mentions légales. */
  legal: {
    siretPlaceholder: '[votre numéro SIRET]',
    hoursPlaceholder: 'lun. – ven. 9h – 19h',
    retentionPlaceholder: '2 ans',
    certificationPlaceholder:
      'En tant que Gestalt-praticienne, je suis soumise au code de déontologie de l\'École Humaniste de Gestalt et à l\'obligation de supervision',
    host: 'IONOS SARL · 7 place de la Gare, BP 70109, 57200 Sarreguemines Cedex, France · 0970 808 911 · www.ionos.fr',
  },
} as const;
