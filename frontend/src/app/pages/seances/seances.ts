import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-seances',
  imports: [RouterLink],
  templateUrl: './seances.html',
  styleUrl: './seances.css',
})
export class Seances {
  protected readonly site = SITE_INFO;
}
