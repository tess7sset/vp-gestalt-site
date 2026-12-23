import { Routes } from '@angular/router';

const BRAND = 'Valérie Petoton, Gestalt-praticienne';

/**
 * Routes du site. Chaque page est chargée en lazy-loading (un bundle par page)
 * pour garder le chargement initial léger.
 *
 * `data.description` alimente la balise meta description (et Open Graph /
 * Twitter) de chaque page — voir SeoService, branché depuis App.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: `${BRAND} basée à Lyon, séances en visio`,
    data: {
      description:
        'Un accompagnement en Gestalt-thérapie, en visio, à l’écoute de ce que vous vivez ici et maintenant, à votre rythme et sans jugement.',
    },
  },
  {
    path: 'la-gestalt',
    loadComponent: () => import('./pages/gestalt/gestalt').then((m) => m.Gestalt),
    title: `La Gestalt-thérapie, une approche humaniste · ${BRAND}`,
    data: {
      description:
        'Qu’est-ce que la Gestalt ? Une approche humaniste qui accueille la personne dans sa globalité et part de ce qu’elle vit aujourd’hui.',
    },
  },
  {
    path: 'qui-suis-je',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: `${BRAND} basée à Lyon`,
    data: {
      description:
        'Mon parcours, ma formation à l’École Humaniste de Gestalt et ma façon d’accompagner, avec écoute, présence et bienveillance.',
    },
  },
  {
    path: 'seances-tarifs',
    loadComponent: () => import('./pages/seances/seances').then((m) => m.Seances),
    title: `Séances de Gestalt en visio, déroulement et tarifs · ${BRAND}`,
    data: {
      description:
        'Séance individuelle de 45 minutes en visio, 70 €. Déroulement, rythme, confidentialité et modalités de rendez-vous.',
    },
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq').then((m) => m.Faq),
    title: `Vos questions sur la thérapie et la Gestalt · ${BRAND}`,
    data: {
      description:
        'Une thérapie, c’est quoi ? Comment se passe une première séance de Gestalt ? Des réponses simples à vos questions.',
    },
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
    title: `Prendre rendez-vous en visio · ${BRAND}`,
    data: {
      description:
        'Une question ou l’envie d’un premier échange ? Contactez-moi par téléphone, par e-mail ou avec le formulaire.',
    },
  },
  {
    path: 'mentions-legales',
    loadComponent: () => import('./pages/legal/legal').then((m) => m.Legal),
    title: `Mentions légales · ${BRAND}`,
    data: {
      description:
        'Mentions légales et politique de confidentialité du site de Valérie Petoton, Gestalt-praticienne.',
    },
  },
  { path: '**', redirectTo: '' },
];
