import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FAQ_SECTIONS } from './faq-content';

@Component({
  selector: 'app-faq',
  imports: [RouterLink],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  protected readonly sections = FAQ_SECTIONS;
}
