import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { SocialLinks } from '../../shared/social-links/social-links';
import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-contact',
  imports: [SocialLinks],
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

  /** Champs du formulaire (state local, sans dépendance à FormsModule). */
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly phone = signal('');
  protected readonly message = signal('');
  protected readonly rgpd = signal(false);

  /** Champ piège anti-robot : doit rester vide (masqué visuellement). */
  protected readonly website = signal('');

  /** Passe à true une fois le message réellement envoyé (affiche le remerciement). */
  protected readonly sent = signal(false);

  /** Envoi en cours : désactive le bouton et affiche « Envoi… ». */
  protected readonly sending = signal(false);

  /** Message d'erreur à afficher si l'envoi échoue (null sinon). */
  protected readonly error = signal<string | null>(null);

  /**
   * Point d'entrée du script d'envoi côté serveur (PHP sur IONOS).
   * Chemin relatif : le fichier public/mail.php est déployé à la racine du site,
   * à côté de index.html.
   */
  private readonly endpoint = 'mail.php';

  protected setValue(sig: { set(v: string): void }, event: Event): void {
    sig.set((event.target as HTMLInputElement | HTMLTextAreaElement).value);
  }

  protected setRgpd(event: Event): void {
    this.rgpd.set((event.target as HTMLInputElement).checked);
  }

  /** Validation minimale côté client (le serveur revalide de toute façon). */
  private isValid(): boolean {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email());
    return this.name().trim() !== '' && emailOk && this.message().trim() !== '' && this.rgpd();
  }

  /**
   * Envoie le formulaire au script PHP (hébergé sur IONOS), qui transmet
   * l'e-mail à la boîte du cabinet. Le remerciement ne s'affiche qu'en cas
   * de succès réel ; une erreur reste dans le formulaire pour réessayer.
   */
  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.sending()) {
      return;
    }

    this.error.set(null);

    if (!this.isValid()) {
      this.error.set('Merci de remplir les champs requis (nom, e-mail valide, message, consentement).');
      return;
    }

    this.sending.set(true);
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name(),
          email: this.email(),
          phone: this.phone(),
          message: this.message(),
          rgpd: this.rgpd(),
          website: this.website(), // honeypot : vide pour un humain
        }),
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;

      if (!response.ok || !result?.ok) {
        throw new Error('send-failed');
      }

      this.sent.set(true);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      this.error.set(
        `Une erreur est survenue lors de l'envoi. Vous pouvez réessayer, ou me contacter directement au ${this.site.phone}.`,
      );
    } finally {
      this.sending.set(false);
    }
  }
}
