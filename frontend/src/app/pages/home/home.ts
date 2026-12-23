import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COMMON_CONTENT } from '../../core/common-content';
import { SITE_INFO } from '../../core/site-info';
import { Modality } from '../../shared/modality/modality';
import { RichText } from '../../shared/rich-text/rich-text';
import { SupportItem } from '../../shared/support-item/support-item';
import { HOME_CONTENT } from './home-content';

@Component({
  selector: 'app-home',
  imports: [Modality, RichText, RouterLink, SupportItem],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly content = HOME_CONTENT;
  protected readonly site = SITE_INFO;
  protected readonly cta = COMMON_CONTENT.cta;
}
