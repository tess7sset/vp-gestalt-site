import { Component } from '@angular/core';

import { ContactForm } from '../../shared/contact-form/contact-form';
import { PageHead } from '../../shared/page-head/page-head';
import { RichText } from '../../shared/rich-text/rich-text';
import { SocialLinks } from '../../shared/social-links/social-links';
import { CONTACT_CONTENT } from './contact-content';

@Component({
  selector: 'app-contact',
  imports: [ContactForm, PageHead, RichText, SocialLinks],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly content = CONTACT_CONTENT;
}
