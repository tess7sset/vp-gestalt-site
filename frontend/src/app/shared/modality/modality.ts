import { Component, input } from '@angular/core';

@Component({
  selector: 'app-modality',
  templateUrl: './modality.html',
  styleUrl: './modality.css',
})
export class Modality {
  readonly icon = input.required<string>();
  readonly label = input.required<string>();
}
