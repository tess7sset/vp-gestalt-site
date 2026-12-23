import { Component, input } from '@angular/core';

import { RichText } from '../rich-text/rich-text';

@Component({
  selector: 'app-modality',
  imports: [RichText],
  templateUrl: './modality.html',
  styleUrl: './modality.css',
})
export class Modality {
  readonly icon = input.required<string>();
  readonly label = input.required<string>();
  readonly text = input.required<string>();
  readonly href = input<string>();
}
