import { nbsp } from '../../shared/nbsp';

export interface SupportItem {
  readonly title: string;
  readonly text: string;
}

export const SUPPORT_ITEMS: readonly SupportItem[] = [
  {
    title: "Un espace d'écoute",
    text: nbsp(
      'Un lieu où déposer ce qui pèse, être entendu·e sans être jugé·e, et mettre des mots sur ce qui se joue pour vous.',
    ),
  },
  {
    title: 'Ici et maintenant',
    text: nbsp(
      "La Gestalt s'intéresse à ce que vous vivez dans le présent (vos ressentis, vos relations, vos façons de fonctionner) pour ouvrir de nouveaux possibles.",
    ),
  },
  {
    title: 'Vers plus de liberté',
    text: nbsp(
      'Retrouver votre capacité à choisir, à ajuster vos relations et à avancer en accord avec ce qui compte vraiment pour vous.',
    ),
  },
];
