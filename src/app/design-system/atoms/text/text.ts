import { Component, input } from '@angular/core';

@Component({
  selector: 'app-text',
  standalone: true,
  template: `<span class="ds-text" [class]="'ds-text--' + variant() + ' ds-text--' + size()"><ng-content></ng-content></span>`,
  styles: [`
    .ds-text {
      font-family: var(--ds-font-sans);
    }
    .ds-text--primary { color: var(--ds-text-primary); }
    .ds-text--secondary { color: var(--ds-text-secondary); }
    .ds-text--success { color: var(--ds-success); }
    .ds-text--error { color: var(--ds-error); }
    
    .ds-text--sm { font-size: var(--ds-text-sm); line-height: var(--ds-leading-relaxed); }
    .ds-text--base { font-size: var(--ds-text-base); line-height: var(--ds-leading-normal); }
    .ds-text--lg { font-size: var(--ds-text-lg); line-height: var(--ds-leading-normal); }
  `]
})
export class TextComponent {
  readonly variant = input('primary'); // 'primary' | 'secondary' | 'success' | 'error'
  readonly size = input('base'); // 'sm' | 'base' | 'lg'
}
