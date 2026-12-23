import { Component } from '@angular/core';

import { SITE_INFO } from '../../core/site-info';

/** Icônes des réseaux sociaux (SVG intégrés, aucun module externe). */
@Component({
  selector: 'app-social-links',
  templateUrl: './social-links.html',
  styleUrl: './social-links.css',
})
export class SocialLinks {
  protected readonly social = SITE_INFO.social;
}
