import { Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'app-page-head',
  templateUrl: './page-head.html',
  styleUrl: './page-head.css',
})
export class PageHead {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly narrow = input(false, { transform: booleanAttribute });
}
