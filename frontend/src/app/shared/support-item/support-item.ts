import { Component, input } from '@angular/core';

@Component({
  selector: 'app-support-item',
  templateUrl: './support-item.html',
  styleUrl: './support-item.css',
})
export class SupportItem {
  readonly num = input.required<number>();
  readonly title = input.required<string>();
  readonly text = input.required<string>();
}
