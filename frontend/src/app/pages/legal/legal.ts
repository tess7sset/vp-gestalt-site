import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RichText } from '../../shared/rich-text/rich-text';
import { LEGAL_CONTENT } from './legal-content';

@Component({
  selector: 'app-legal',
  imports: [RichText, RouterLink],
  templateUrl: './legal.html',
  styleUrl: './legal.css',
})
export class Legal {
  protected readonly content = LEGAL_CONTENT;
}
