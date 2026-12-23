export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface FaqSection {
  readonly title: string;
  readonly items: readonly FaqItem[];
}

/** Espaces insécables devant la ponctuation double, « € » et « h », et dans les guillemets. */
const nbsp = (text: string): string =>
  text.replace(/ (?=[?!:;»€])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) h\b/g, '$1\u00a0h');

const item = (question: string, answer: string): FaqItem => ({
  question: nbsp(question),
  answer: nbsp(answer),
});

/** Textes validés par Valérie : à reprendre mot pour mot. */
export const FAQ_SECTIONS: readonly FaqSection[] = [
  {
    title: 'La thérapie',
    items: [
      item(
        'Une thérapie, c’est quoi ?',
        'C’est un espace rien que pour vous, où déposer ce que vous vivez, avec quelqu’un qui vous écoute sans vous juger. Au fil des séances, un lien de confiance se tisse. Il vous aide à mieux comprendre ce qui se joue, à entendre vos besoins et à retrouver de la liberté dans vos choix.',
      ),
      item(
        'Faut-il aller mal pour consulter ?',
        'Non. On peut venir pour traverser une difficulté, mais aussi pour mieux se connaître, clarifier un choix ou prendre un temps pour soi. Il n’y a pas de « bonne » raison de venir : la vôtre suffit.',
      ),
      item(
        'Allez-vous me donner des conseils ?',
        'Mon rôle est plutôt d’accueillir ce qui est là et de cheminer avec vous, à votre rythme. Vous êtes la personne qui connaît le mieux votre vie, et je vous aide à retrouver vos propres ressources.',
      ),
    ],
  },
  {
    title: 'La Gestalt',
    items: [
      item(
        'La Gestalt, c’est quoi ?',
        'Le mot vient de l’allemand gestalten, « mettre en forme ». Fritz et Laura Perls ont posé les bases de cette approche humaniste, dont la théorie paraît en 1951. Elle vous accueille dans votre globalité : votre corps, vos émotions, vos pensées et vos relations.',
      ),
      item(
        'Concrètement, à quoi s’intéresse-t-elle ?',
        'Au « comment », plus qu’au « pourquoi » : comment vous vivez les situations aujourd’hui, comment vous entrez en relation, comment se manifestent vos émotions et vos besoins. Nous partons du présent, car c’est là que le changement devient possible.',
      ),
      item(
        'Et mon passé, alors ?',
        'Votre histoire compte, mais elle ne décide pas de tout ce que vous pouvez devenir. Nous l’accueillons quand elle se manifeste dans ce que vous vivez aujourd’hui.',
      ),
      item(
        'Pourquoi est-ce que je revis toujours les mêmes situations ?',
        'Changer de travail, de partenaire, de ville, et retrouver la même impasse : beaucoup de personnes connaissent cela. Ce sont souvent d’anciennes façons de s’ajuster, qui vous ont été utiles et continuent d’agir. Les repérer, c’est déjà commencer à en sortir.',
      ),
      item(
        'Que fait-on des émotions ?',
        'On les écoute. La colère, la tristesse, la peur ou la joie signalent souvent un besoin. Elles ont toutes leur place, et nous pouvons ralentir dès que vous en ressentez l’envie.',
      ),
    ],
  },
  {
    title: 'Les séances',
    items: [
      item(
        'Comment se passe la première séance ?',
        'C’est un temps pour faire connaissance. Vous me parlez de ce qui vous amène, je vous présente ma façon de travailler. Puis nous voyons ensemble si cet espace vous convient, sans aucun engagement.',
      ),
      item(
        'Et si je ne sais pas quoi dire ?',
        'C’est fréquent, et ce n’est pas un problème. Nous pouvons partir de ce qui est là, maintenant : une sensation, une hésitation, un silence.',
      ),
      item(
        'Combien de temps dure un accompagnement ?',
        'Aussi longtemps que cela vous est utile. Nous faisons le point régulièrement, ensemble, et vous restez libre d’arrêter quand vous le souhaitez.',
      ),
      item(
        'Ce que je dis reste-t-il confidentiel ?',
        'Oui. Je suis tenue au secret par mon code de déontologie. Lorsque j’évoque mon travail en supervision, c’est toujours de façon anonyme.',
      ),
      item(
        'La visio, est-ce que ça marche vraiment ?',
        'Pour beaucoup de personnes, oui. Le cadre d’écoute et de confidentialité reste le même. Il suffit d’un endroit calme où vous vous sentez à l’aise.',
      ),
    ],
  },
  {
    title: 'En pratique',
    items: [
      item(
        'Quel est le tarif ?',
        'La séance de 45 minutes est à 70 €, à régler par virement ou en espèces. Elle n’est pas remboursée par l’Assurance maladie, mais certaines mutuelles peuvent participer.',
      ),
      item(
        'À quel rythme se voit-on ?',
        'Chaque semaine ou tous les quinze jours, à ajuster selon vos besoins.',
      ),
      item(
        'Et si j’ai un empêchement ?',
        'Cela arrive. Merci simplement de me prévenir au moins 48 h à l’avance.',
      ),
      item(
        'Et en cas d’urgence ?',
        'Je ne peux pas assurer les urgences, et votre sécurité passe avant tout. En cas de danger immédiat, appelez le 15 ou le 112. Si vous avez des idées suicidaires, le 3114 vous répond gratuitement, jour et nuit.',
      ),
    ],
  },
];
