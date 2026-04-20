import { Component, input } from '@angular/core';

@Component({
  selector: 'app-heading',
  standalone: true,
  host: {
    '[attr.role]': '"heading"',
    '[attr.aria-level]': 'level()',
    '[class]': '"ds-heading ds-heading--" + variant()'
  },
  template: `<ng-content></ng-content>`,
  styles: [`
    :host {
      display: block; /* Custom element needs display block to behave like h1-h6 */
    }
    .ds-heading {
      font-family: var(--ds-font-heading);
      margin: 0;
      line-height: var(--ds-leading-tight);
      letter-spacing: var(--ds-tracking-tight);
    }
    .ds-heading--brand {
      font-size: var(--ds-text-3xl);
      font-weight: var(--ds-font-bold);
      background: var(--ds-gradient-brand);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .ds-heading--section {
      font-family: var(--ds-font-mono);
      font-size: var(--ds-text-xl);
      font-weight: var(--ds-font-semibold);
      color: var(--ds-text-primary);
      letter-spacing: -0.02em;
    }
    .ds-heading--card {
      font-size: var(--ds-text-lg);
      font-weight: var(--ds-font-medium);
      color: var(--ds-text-primary);
    }
    .ds-heading--base {
      font-size: var(--ds-text-base);
      font-weight: var(--ds-font-semibold);
      color: var(--ds-text-primary);
    }
  `]
})
export class HeadingComponent {
  readonly level = input('2'); // '1' | '2' | '3' | '4' | '5' | '6'
  readonly variant = input('base'); // 'brand' | 'section' | 'card' | 'base'
}
