import { Component, input } from '@angular/core';

export type CardVariant = 'default' | 'gradient-border';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div [class]="variant() === 'gradient-border' ? 'ds-card-gradient-wrapper' : 'ds-card-default-wrapper'">
      <div class="ds-card" [class.ds-card--gradient-content]="variant() === 'gradient-border'" [class.ds-card--default]="variant() === 'default'">
        <ng-content />
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100%;
    }

    .ds-card-default-wrapper {
      height: 100%;
    }

    .ds-card {
      font-family: var(--ds-font-sans);
      border-radius: var(--ds-radius-xl);
      padding: var(--ds-space-6);
      transition: all var(--ds-transition-base);
      background-color: var(--ds-bg-app); /* Matches application background perfectly */
      height: 100%;
    }

    /* ── Default (Classic Border) ── */
    .ds-card--default {
      border: 1px solid var(--ds-border-default);
    }
    .ds-card--default:hover {
      border-color: var(--ds-border-strong);
    }

    /* ── Gradient border ── */
    .ds-card-gradient-wrapper {
      padding: 1px; /* The thickness of the gradient border */
      border-radius: var(--ds-radius-xl);
      background: linear-gradient(135deg, var(--ds-accent) 0%, #8b5cf6 40%, #d946ef 70%, var(--ds-accent) 100%);
      background-size: 200% 200%;
      animation: ds-anim-shimmer 3s linear infinite;
      transition: all var(--ds-transition-base);
      height: 100%;
    }

    .ds-card-gradient-wrapper:hover {
      box-shadow: var(--ds-shadow-glow);
    }

    .ds-card--gradient-content {
      border-radius: calc(var(--ds-radius-xl) - 1px);
      border: none;
    }

    @keyframes ds-anim-shimmer {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  `],
})
export class CardComponent {
  readonly variant = input<CardVariant>('default');
}
