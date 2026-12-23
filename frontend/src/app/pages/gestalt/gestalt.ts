import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COMMON_CONTENT } from '../../core/common-content';
import { InfoIcon } from '../../shared/info-icon/info-icon';
import { PageHead } from '../../shared/page-head/page-head';
import { PhotoIntro } from '../../shared/photo-intro/photo-intro';
import { RichText } from '../../shared/rich-text/rich-text';
import { GESTALT_CONTENT } from './gestalt-content';

@Component({
  selector: 'app-gestalt',
  imports: [InfoIcon, PageHead, PhotoIntro, RichText, RouterLink],
  templateUrl: './gestalt.html',
  styleUrl: './gestalt.css',
})
export class Gestalt {
  protected readonly content = GESTALT_CONTENT;
  protected readonly cta = COMMON_CONTENT.cta;
}
