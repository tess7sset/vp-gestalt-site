/**
 * Liens de navigation principale, partagés par le header et le footer.
 * Modifier ici met à jour les deux.
 */
export interface NavLink {
  readonly label: string;
  readonly path: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Accueil', path: '/' },
  { label: 'La Gestalt', path: '/la-gestalt' },
  { label: 'Qui suis-je', path: '/qui-suis-je' },
  { label: 'Séances & tarifs', path: '/seances-tarifs' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];
