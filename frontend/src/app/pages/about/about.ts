import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SchoolLink } from '../../shared/school-link/school-link';
import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-about',
  imports: [RouterLink, SchoolLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly site = SITE_INFO;
}
