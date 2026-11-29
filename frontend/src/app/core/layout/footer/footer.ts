import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NAV_LINKS } from '../../navigation';
import { SITE_INFO } from '../../site-info';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly site = SITE_INFO;
}
