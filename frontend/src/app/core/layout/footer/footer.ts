import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAV_LINKS } from '../../navigation';
import { RichText } from '../../../shared/rich-text/rich-text';
import { SocialLinks } from '../../../shared/social-links/social-links';
import { SITE_INFO } from '../../site-info';
import { FOOTER_CONTENT } from './footer-content';

@Component({
  selector: 'app-footer',
  imports: [RichText, RouterLink, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly content = FOOTER_CONTENT;
  protected readonly site = SITE_INFO;
}
