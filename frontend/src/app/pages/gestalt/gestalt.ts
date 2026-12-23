import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { InfoIcon } from '../../shared/info-icon/info-icon';
import { PageHead } from '../../shared/page-head/page-head';
import { PhotoIntro } from '../../shared/photo-intro/photo-intro';
import { SchoolLink } from '../../shared/school-link/school-link';
import { REPERES, SITUATIONS } from './gestalt-content';

@Component({
  selector: 'app-gestalt',
  imports: [InfoIcon, PageHead, PhotoIntro, RouterLink, SchoolLink],
  templateUrl: './gestalt.html',
  styleUrl: './gestalt.css',
})
export class Gestalt {
  protected readonly reperes = REPERES;
  protected readonly situations = SITUATIONS;
}
