import { SITE_INFO } from '../../core/site-info';
import { defineContent } from '../content';

export const CONTACT_FORM_CONTENT = defineContent({
  title: 'Formulaire de contact',
  hint: "Les champs marqués d'un * sont requis.",

  fields: {
    name: { label: 'Nom *', placeholder: 'Votre nom' },
    email: { label: 'E-mail *', placeholder: 'vous@exemple.fr' },
    phone: { label: 'Téléphone', placeholder: '06 __ __ __ __' },
    message: {
      label: 'Votre message *',
      placeholder: 'Dites-moi en quelques mots ce qui vous amène…',
    },
  },

  consent: "J'accepte que mes informations soient utilisées pour être recontacté·e.",
  submit: 'Envoyer',
  sending: 'Envoi…',
  privacy:
    'En envoyant ce formulaire, vos données sont utilisées uniquement pour répondre à votre demande et ne sont jamais transmises à des tiers.',

  errors: {
    invalid: 'Merci de remplir les champs requis (nom, e-mail valide, message, consentement).',
    send: `Une erreur est survenue lors de l'envoi. Vous pouvez réessayer, ou me contacter directement au ${SITE_INFO.phone}.`,
  },

  thanks: {
    title: 'Merci pour votre message',
    text: 'Je vous réponds dès que possible. Pour une demande urgente, appelez le [[telephone]].',
  },
});
