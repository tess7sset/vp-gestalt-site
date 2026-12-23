import { Component } from '@angular/core';

import { SITE_INFO } from '../../core/site-info';

@Component({
  selector: 'app-school-link',
  templateUrl: './school-link.html',
  styleUrl: './school-link.css',
})
export class SchoolLink {
  protected readonly school = SITE_INFO.school;
}
