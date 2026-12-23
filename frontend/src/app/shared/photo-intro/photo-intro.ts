import { Component, input } from '@angular/core';

@Component({
  selector: 'app-photo-intro',
  templateUrl: './photo-intro.html',
  styleUrl: './photo-intro.css',
})
export class PhotoIntro {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
}
