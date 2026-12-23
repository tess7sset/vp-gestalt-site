import { nbsp } from '../../shared/nbsp';

export interface Repere {
  readonly title: string;
  readonly text: string;
}

export const REPERES: readonly Repere[] = [
  {
    title: "L'ici et maintenant",
    text: nbsp(
      "Nous partons de ce que vous ressentez et vivez dans le présent, car c'est là que le changement devient possible.",
    ),
  },
  {
    title: 'La conscience',
    text: nbsp(
      "Prendre conscience de ses fonctionnements, de ses émotions et de ses besoins, c'est déjà commencer à retrouver de la liberté.",
    ),
  },
  {
    title: 'La relation',
    text: nbsp(
      "Le lien de confiance qui se tisse au fil des séances est, en lui-même, un espace d'expérience et de transformation.",
    ),
  },
  {
    title: 'La responsabilité & le choix',
    text: nbsp(
      'Non pas au sens de la culpabilité, mais de la capacité à reprendre du pouvoir sur sa vie, à retrouver un espace de choix dans chaque situation.',
    ),
  },
  {
    title: "L'ajustement créateur",
    text: nbsp(
      'Souvent, le changement passe par de petits ajustements plutôt que par de grands bouleversements.',
    ),
  },
];

export const SITUATIONS: readonly string[] = [
  'une période de transition (professionnelle, familiale, personnelle) ;',
  'des difficultés relationnelles ou affectives ;',
  "un manque de confiance ou d'estime de soi ;",
  "du stress, de l'anxiété, un sentiment de « trop-plein » ou de vide ;",
  'une épreuve, une perte, un moment de vie qui vous déborde ;',
  'ou tout simplement le désir de mieux vous connaître et de vivre plus en accord avec vous-même.',
].map(nbsp);
