import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly site = SITE_INFO;
}
