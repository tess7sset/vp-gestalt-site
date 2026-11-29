import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

import { Header } from './core/layout/header/header';
import { Footer } from './core/layout/footer/footer';
import { Seo } from './core/seo';
import { STRUCTURED_DATA } from './core/structured-data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly seo = inject(Seo);

  private readonly navigationEnd = this.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd),
  );

  /** Logo en filigrane affiché sur toutes les pages sauf l'accueil (qui a son propre fond). */
  protected readonly isHome = toSignal(
    this.navigationEnd.pipe(map((event) => event.urlAfterRedirects === '/')),
    { initialValue: this.router.url === '/' },
  );

  constructor() {
    // Données structurées de l'activité (identité du site, pas propre à une route).
    this.seo.setJsonLd('structured-data', STRUCTURED_DATA);

    // Met à jour meta description, canonical et Open Graph/Twitter à chaque navigation,
    // d'après `data.description` défini sur la route active (app.routes.ts).
    this.navigationEnd.subscribe((event) => {
      let route = this.activatedRoute.root;
      while (route.firstChild) {
        route = route.firstChild;
      }
      const description = route.snapshot.data['description'] as string | undefined;
      // Lu depuis la config de route plutôt que Title.getTitle() : le Router met à jour le
      // <title> sur ce même événement, l'ordre entre les deux abonnements n'est pas garanti.
      const title = route.snapshot.routeConfig?.title as string | undefined;
      if (description && title) {
        this.seo.updatePage(event.urlAfterRedirects.split(/[?#]/)[0], title, description);
      }
    });
  }
}
