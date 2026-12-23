import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

/** Domaine de production, pour les URLs absolues (canonical, Open Graph, sitemap). */
export const SITE_URL = 'https://gestalt-lyon.com';

/** Image de partage (Open Graph / Twitter Card), 1200 × 630 px. */
const DEFAULT_SHARE_IMAGE = `${SITE_URL}/partage.jpg`;

/**
 * Centralise les balises meta qui changent à chaque page (description, canonical,
 * Open Graph, Twitter Card) et l'injection de données structurées JSON-LD.
 * Le titre (<title>) reste géré par Angular Router via la propriété `title` des routes.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  /** À appeler à chaque navigation, avec le chemin, le titre et la description de la route. */
  updatePage(path: string, pageTitle: string, description: string): void {
    const url = `${SITE_URL}${path}`;

    this.meta.updateTag({ name: 'description', content: description });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Valérie Petoton, Gestalt-praticienne' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: DEFAULT_SHARE_IMAGE });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: DEFAULT_SHARE_IMAGE });

    this.setCanonical(url);
  }

  /** Injecte (ou remplace) un bloc JSON-LD identifié par `id`. */
  setJsonLd(id: string, data: unknown): void {
    this.document.getElementById(id)?.remove();

    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
