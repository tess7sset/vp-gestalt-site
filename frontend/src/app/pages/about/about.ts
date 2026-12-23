import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COMMON_CONTENT } from '../../core/common-content';
import { RichText } from '../../shared/rich-text/rich-text';
import { ABOUT_CONTENT } from './about-content';

@Component({
  selector: 'app-about',
  imports: [RichText, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly content = ABOUT_CONTENT;
  protected readonly cta = COMMON_CONTENT.cta;
}
