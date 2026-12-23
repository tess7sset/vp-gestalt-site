import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { ContactForm } from '../../shared/contact-form/contact-form';
import { PageHead } from '../../shared/page-head/page-head';
import { RichText } from '../../shared/rich-text/rich-text';
import { SocialLinks } from '../../shared/social-links/social-links';
import { SITE_INFO } from '../../core/site-info';
import { CONTACT_CONTENT } from './contact-content';

@Component({
  selector: 'app-contact',
  imports: [ContactForm, PageHead, RichText, SocialLinks],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly content = CONTACT_CONTENT;

  /**
   * Carte Google Maps intégrée via iframe « output=embed » : aucun compte ni
   * clé API requis. Le repère se place automatiquement sur l'adresse.
   * On passe par bypassSecurityTrustResourceUrl car Angular bloque les src
   * d'iframe non approuvés.
   */
  protected readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.google.com/maps?q=${encodeURIComponent(
      `${SITE_INFO.address.street}, ${SITE_INFO.address.postalCity}`,
    )}&z=16&hl=fr&output=embed`,
  );
}
