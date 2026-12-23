import { SITE_INFO } from '../../core/site-info';
import { defineContent } from '../../shared/content';

const { address, phone, phoneHref, email, legal } = SITE_INFO;

export const CONTACT_CONTENT = defineContent({
  head: {
    eyebrow: 'Contact',
    heading: 'Prendre rendez-vous',
    text: "Vous souhaitez prendre rendez-vous pour un accompagnement en Gestalt à Lyon, au cabinet ou en téléconsultation, ou simplement poser une question avant de vous lancer ? N'hésitez pas à me contacter. Je vous réponds dès que possible.",
  },

  coords: {
    title: 'Mes coordonnées',
    items: [
      { label: 'Cabinet', text: `${address.street}, ${address.postalCity}\n${address.area}` },
      { label: 'Téléphone', text: phone, href: phoneHref },
      { label: 'E-mail', text: email, href: `mailto:${email}` },
      { label: 'Téléconsultation', text: 'Possible sur rendez-vous' },
      { label: 'Horaires', text: legal.hoursPlaceholder },
    ],
    note: 'Je suis souvent en consultation : laissez-moi un message ou un SMS, je vous rappelle.',
  },

  access: {
    title: 'Accès',
    mapTitle: `Localisation du cabinet : ${address.street}, ${address.postalCity}`,
    text: address.access,
  },
});
