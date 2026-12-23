import { Component, input } from '@angular/core';

import { RichText } from '../rich-text/rich-text';

@Component({
  selector: 'app-support-item',
  imports: [RichText],
  templateUrl: './support-item.html',
  styleUrl: './support-item.css',
})
export class SupportItem {
  readonly num = input.required<number>();
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
