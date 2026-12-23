import { SITE_INFO } from '../../core/site-info';
import { defineContent } from '../../shared/content';

const { address, phone, phoneHref, session } = SITE_INFO;

export const HOME_CONTENT = defineContent({
  hero: {
    eyebrow: 'Gestalt-thérapie · Lyon 9 & téléconsultation',
    heading: "Retrouver du mouvement là où l'on se sent bloqué·e",
    text: "Un accompagnement en Gestalt à l'écoute de ce que vous vivez, ici et maintenant, à votre rythme et sans jugement.",
  },

  welcome: {
    eyebrow: 'Bienvenue',
    lead: "Vous traversez une période difficile, un doute, une transition, ou vous sentez simplement qu'il est temps de prendre soin de vous : vous êtes au bon endroit.",
    text: "Je vous accueille dans un cadre bienveillant et sans jugement, au cœur de Lyon 9, dans le quartier de Valmy. Ensemble, nous prenons le temps d'explorer ce que vous vivez, non pas pour l'analyser à distance, mais pour le comprendre de l'intérieur et retrouver, pas à pas, votre liberté d'agir et de choisir.",
  },

  support: {
    title: 'Comment je peux vous accompagner',
    items: [
      {
        title: "Un espace d'écoute",
        text: 'Un lieu où déposer ce qui pèse, être entendu·e sans être jugé·e, et mettre des mots sur ce qui se joue pour vous.',
      },
      {
        title: 'Ici et maintenant',
        text: "La Gestalt s'intéresse à ce que vous vivez dans le présent (vos ressentis, vos relations, vos façons de fonctionner) pour ouvrir de nouveaux possibles.",
      },
      {
        title: 'Vers plus de liberté',
        text: 'Retrouver votre capacité à choisir, à ajuster vos relations et à avancer en accord avec ce qui compte vraiment pour vous.',
      },
    ],
  },

  modalities: [
    {
      icon: 'icon-cabinet.svg',
      label: 'Au cabinet',
      text: `${address.street}, ${address.postalCity}\n${address.area}`,
    },
    {
      icon: 'icon-video.svg',
      label: 'À distance',
      text: 'En téléconsultation,\noù que vous soyez',
    },
    {
      icon: 'icon-clock.svg',
      label: 'Séances',
      text: `Sur rendez-vous\n${session.duration}`,
    },
    { icon: 'icon-phone.svg', label: 'Téléphone', text: phone, href: phoneHref },
  ],

  firstStep: {
    title: 'Faire le premier pas',
    text: 'Un premier échange permet de faire connaissance et de voir si nous souhaitons cheminer ensemble.',
  },
});
