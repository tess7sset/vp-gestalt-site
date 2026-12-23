import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAV_LINKS } from '../../navigation';
import { SchoolLink } from '../../../shared/school-link/school-link';
import { SocialLinks } from '../../../shared/social-links/social-links';
import { SITE_INFO } from '../../site-info';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, SchoolLink, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly site = SITE_INFO;
}
