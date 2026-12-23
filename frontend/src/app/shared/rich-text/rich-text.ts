import { Component, computed, input } from '@angular/core';

import { SITE_INFO } from '../../core/site-info';
import { SchoolLink } from '../school-link/school-link';

type PartType = 'text' | 'bold' | 'mono' | 'break' | 'school' | 'phone';

interface Part {
  readonly type: PartType;
  readonly value: string;
}

const MARKS = /(\*\*.+?\*\*|__.+?__|\[\[ecole\]\]|\[\[telephone\]\]|\n)/;

function toPart(value: string): Part {
  if (value === '\n') return { type: 'break', value };
  if (value === '[[ecole]]') return { type: 'school', value };
  if (value === '[[telephone]]') return { type: 'phone', value };
  if (/^\*\*.+\*\*$/.test(value)) return { type: 'bold', value: value.slice(2, -2) };
  if (/^__.+__$/.test(value)) return { type: 'mono', value: value.slice(2, -2) };
  return { type: 'text', value };
}

/** Affiche un texte de contenu avec sa mise en forme (syntaxe : voir shared/content.ts). */
@Component({
  selector: '[appText]',
  imports: [SchoolLink],
  templateUrl: './rich-text.html',
  styleUrl: './rich-text.css',
})
export class RichText {
  readonly text = input.required<string>({ alias: 'appText' });

  protected readonly site = SITE_INFO;
  protected readonly parts = computed(() => this.text().split(MARKS).filter(Boolean).map(toPart));
}
