import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Modality } from '../../shared/modality/modality';
import { SupportItem } from '../../shared/support-item/support-item';
import { SITE_INFO } from '../../core/site-info';
import { SUPPORT_ITEMS } from './home-content';

@Component({
  selector: 'app-home',
  imports: [Modality, RouterLink, SupportItem],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly site = SITE_INFO;
  protected readonly supportItems = SUPPORT_ITEMS;
}
