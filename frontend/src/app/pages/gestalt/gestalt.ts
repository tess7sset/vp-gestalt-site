import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-gestalt',
  imports: [RouterLink],
  templateUrl: './gestalt.html',
  styleUrl: './gestalt.css',
})
export class Gestalt {
  protected readonly site = SITE_INFO;
}
