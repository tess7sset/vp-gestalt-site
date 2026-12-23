import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AccessInfo } from '../../shared/access-info/access-info';
import { InfoIcon } from '../../shared/info-icon/info-icon';
import { PageHead } from '../../shared/page-head/page-head';
import { PhotoIntro } from '../../shared/photo-intro/photo-intro';
import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-seances',
  imports: [AccessInfo, InfoIcon, PageHead, PhotoIntro, RouterLink],
  templateUrl: './seances.html',
  styleUrl: './seances.css',
})
export class Seances {
  protected readonly site = SITE_INFO;
}
