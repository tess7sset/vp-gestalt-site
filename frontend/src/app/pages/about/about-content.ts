import { SITE_INFO } from '../../core/site-info';
import { defineContent } from '../../shared/content';

export const ABOUT_CONTENT = defineContent({
  photo: {
    src: 'portrait.jpg',
    alt: SITE_INFO.name,
    caption: 'Écoute · Présence · Transformation',
  },

  head: {
    eyebrow: 'Qui suis-je',
    heading: `Bonjour, je suis ${SITE_INFO.name}.`,
    text: 'Gestalt-praticienne, je reçois à Lyon 9 (quartier Valmy) et en téléconsultation.',
  },

  sections: [
    {
      title: "Mon chemin jusqu'ici",
      paragraphs: [
        "Curieuse de nature, j'ai construit un parcours professionnel riche et varié : de la communication au management d'équipe, de la relation client à l'accompagnement de structures et de personnes. Ces expériences m'ont mise au contact d'univers et de personnalités très différents, et m'ont appris, année après année, à écouter, à m'adapter et à accueillir chacun·e là où il en est.",
        "Le fil conducteur : l'intérêt pour la psychologie, l'envie de comprendre ce qui anime les personnes et leur façon d'être au monde et, depuis toujours, ce désir profond d'aider les autres.",
        "À un moment de ma vie, j'ai choisi de donner à mon orientation professionnelle un sens qui me tient vraiment à cœur : mettre cette expérience de vie et cette sensibilité au service de l'accompagnement. La Gestalt s'est alors imposée comme une évidence.",
      ],
    },
    {
      title: 'Une formation qui commence par soi',
      paragraphs: [
        "Je me suis formée à la Gestalt-thérapie intégrative au sein de l'[[ecole]]. C'est une formation exigeante, qui a la particularité de commencer par un long travail sur soi : avant d'accompagner les autres, on apprend à se connaître, à traverser ses propres zones sensibles, à développer sa présence. Ce cheminement personnel est le socle sur lequel reposent ensuite les compétences que je mets au service des personnes que j'accompagne.",
      ],
      note: SITE_INFO.legal.certificationPlaceholder,
    },
    {
      title: 'Ce qui me caractérise',
      paragraphs: [
        "La curiosité, une grande ouverture d'esprit et la capacité d'accueillir chaque personne telle qu'elle est, sans jugement. De mon parcours, je garde aussi l'adaptabilité et le goût profond de la relation. Je ne détiens pas de réponses toutes faites : mon rôle est de cheminer à vos côtés, avec écoute et bienveillance, pour que vous retrouviez vos propres ressources et votre liberté d'avancer.",
      ],
    },
  ],
});
