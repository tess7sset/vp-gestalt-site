import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { COMMON_CONTENT } from '../../common-content';
import { NAV_LINKS } from '../../navigation';
import { SITE_INFO } from '../../site-info';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly links = NAV_LINKS;
  protected readonly site = SITE_INFO;
  protected readonly cta = COMMON_CONTENT.cta;

  /** Ouverture du menu mobile. */
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
