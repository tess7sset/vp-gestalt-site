import { SITE_INFO } from '../../core/site-info';
import { defineContent } from '../../shared/content';

const { address, session } = SITE_INFO;

export const SEANCES_CONTENT = defineContent({
  head: { eyebrow: 'En pratique', heading: "Le déroulement d'une séance" },

  intro: {
    photo: { src: 'gestalt_seance_2.jpg', alt: 'Séance de Gestalt-thérapie' },
    sections: [
      {
        title: 'Un premier rendez-vous pour faire connaissance',
        text: "La première séance est un temps de rencontre. Vous m'expliquez ce qui vous amène, vos attentes, et je vous présente ma façon de travailler. C’est aussi l’occasion de voir si le contact s’établit : la qualité de la relation thérapeutique est essentielle en Gestalt. Vous n’avez aucun engagement à poursuivre et restez libre à chaque étape.",
      },
      {
        title: 'Le déroulement des séances',
        text: "Il n'y a pas de séance « type » : nous partons de ce qui est présent pour vous ce jour-là. À travers l'échange, l'attention portée à vos ressentis et, parfois, de petites expérimentations, nous explorons ensemble ce qui se joue, à votre rythme et dans le respect de vos limites.",
      },
    ],
  },

  facts: [
    { label: 'Durée', highlight: session.duration, text: 'la séance' },
    {
      label: 'Fréquence',
      text: "Le rythme idéal est d'**1 séance par semaine** ou tous les **15 jours**, à ajuster selon vos besoins.",
    },
    {
      label: 'Accompagnement',
      text: 'Variable : de quelques séances à un cheminement plus long, selon le travail nécessaire.',
    },
  ],

  places: {
    title: 'Au cabinet ou à distance',
    items: [
      {
        icon: 'icon-cabinet.svg',
        title: 'Au cabinet',
        text: `${address.street}, ${address.postalCity} (${address.area}). Dans un espace calme et confidentiel.\n${address.access}`,
      },
      {
        icon: 'icon-video.svg',
        title: 'En téléconsultation',
        text: "La séance se déroule par visioconférence, avec le même cadre d'écoute et de confidentialité qu'au cabinet. Une solution adaptée si vous êtes éloigné·e, en déplacement, ou que vous préférez le confort de chez vous. Il vous suffit d'un endroit tranquille et d'une connexion internet.",
      },
    ],
  },

  confidentiality: {
    title: 'Confidentialité',
    text: 'Tout ce qui se dit en séance reste strictement confidentiel.',
  },

  prices: {
    title: 'Tarifs',
    name: `Séance individuelle · ${session.duration}`,
    detail: 'Au cabinet ou en téléconsultation',
    price: session.price,
    note: "Règlement par virement ou en espèces. Certaines mutuelles proposent un remboursement partiel, n'hésitez pas à vous renseigner auprès de la vôtre.",
  },

  booking: {
    title: 'Rendez-vous & annulation',
    text: "La prise de rendez-vous se fait par téléphone au [[telephone]] ou via le formulaire de contact. En cas d'empêchement, merci de me prévenir au moins 48 h à l'avance.",
  },
});
