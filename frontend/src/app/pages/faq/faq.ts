import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COMMON_CONTENT } from '../../core/common-content';
import { PageHead } from '../../shared/page-head/page-head';
import { RichText } from '../../shared/rich-text/rich-text';
import { FAQ_CONTENT } from './faq-content';

@Component({
  selector: 'app-faq',
  imports: [PageHead, RichText, RouterLink],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  protected readonly content = FAQ_CONTENT;
  protected readonly cta = COMMON_CONTENT.cta;
}
