import { defineContent } from '../../../shared/content';
import { COMMON_CONTENT } from '../../common-content';
import { SITE_INFO } from '../../site-info';

const { address, phone, email } = SITE_INFO;

export const FOOTER_CONTENT = defineContent({
  flagAlt: 'Cabinet safe et inclusif pour les personnes LGBTQIA+',
  coords: `${address.street}, ${address.postalCity} (${address.area})
${phone} · ${email}
Consultations au cabinet et en téléconsultation
Formée à l'[[ecole]]`,
  navTitle: 'Navigation',
  infosTitle: 'Informations',
  infos: [
    { label: 'Mentions légales', path: '/mentions-legales', fragment: undefined },
    {
      label: 'Politique de confidentialité',
      path: '/mentions-legales',
      fragment: 'confidentialite',
    },
    { label: COMMON_CONTENT.cta, path: '/contact', fragment: undefined },
  ],
  note: 'La Gestalt-thérapie est un accompagnement relationnel ; elle ne se substitue pas à un suivi médical ou psychiatrique.',
});
