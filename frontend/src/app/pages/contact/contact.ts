import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { AccessInfo } from '../../shared/access-info/access-info';
import { ContactForm } from '../../shared/contact-form/contact-form';
import { PageHead } from '../../shared/page-head/page-head';
import { SocialLinks } from '../../shared/social-links/social-links';
import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-contact',
  imports: [AccessInfo, ContactForm, PageHead, SocialLinks],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly site = SITE_INFO;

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
