import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAV_LINKS } from '../../navigation';
import { SocialLinks } from '../../../shared/social-links/social-links';
import { SITE_INFO } from '../../site-info';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly site = SITE_INFO;
}
