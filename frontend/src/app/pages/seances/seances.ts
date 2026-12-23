import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COMMON_CONTENT } from '../../core/common-content';
import { InfoIcon } from '../../shared/info-icon/info-icon';
import { PageHead } from '../../shared/page-head/page-head';
import { PhotoIntro } from '../../shared/photo-intro/photo-intro';
import { RichText } from '../../shared/rich-text/rich-text';
import { SEANCES_CONTENT } from './seances-content';

@Component({
  selector: 'app-seances',
  imports: [InfoIcon, PageHead, PhotoIntro, RichText, RouterLink],
  templateUrl: './seances.html',
  styleUrl: './seances.css',
})
export class Seances {
  protected readonly content = SEANCES_CONTENT;
  protected readonly cta = COMMON_CONTENT.cta;
}
