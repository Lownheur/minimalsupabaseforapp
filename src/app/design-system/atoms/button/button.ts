import { Component, input } from '@angular/core';

export type ButtonVariant = 'action' | 'accept' | 'refuse' | 'cancel' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      class="ds-btn"
      [class]="'ds-btn ds-btn--' + variant() + ' ds-btn--' + size()"
      [class.ds-btn--loading]="loading()"
      [disabled]="disabled() || loading()"
    >
      @if (loading()) {
        <span class="spinner"></span>
      }
      <ng-content />
    </button>
  `,
  styles: [`
    .ds-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--ds-space-2);
      font-family: var(--ds-font-sans);
      font-weight: var(--ds-font-medium);
      border: 1px solid transparent;
      border-radius: var(--ds-radius-lg);
      cursor: pointer;
      transition: all var(--ds-transition-base);
      white-space: nowrap;
      position: relative;
      overflow: hidden;
    }

    .ds-btn:active:not(:disabled) {
      transform: scale(0.97);
    }

    .ds-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* ── Sizes ── */
    .ds-btn--sm {
      font-size: var(--ds-text-xs);
      padding: var(--ds-space-1) var(--ds-space-3);
      height: 32px;
    }

    .ds-btn--md {
      font-size: var(--ds-text-sm);
      padding: var(--ds-space-2) var(--ds-space-5);
      height: 40px;
    }

    .ds-btn--lg {
      font-size: var(--ds-text-base);
      padding: var(--ds-space-3) var(--ds-space-8);
      height: 48px;
    }

    /* ── Action (Primary) ── */
    .ds-btn--action {
      background: var(--ds-accent);
      color: var(--ds-accent-text);
      box-shadow: var(--ds-shadow-sm);
    }
    .ds-btn--action:hover:not(:disabled) {
      background: var(--ds-accent-hover);
      box-shadow: var(--ds-shadow-md), var(--ds-shadow-glow);
    }

    /* ── Accept (Success) ── */
    .ds-btn--accept {
      background: var(--ds-success);
      color: #ffffff;
      box-shadow: var(--ds-shadow-sm);
    }
    .ds-btn--accept:hover:not(:disabled) {
      background: #059669; /* darker success */
      box-shadow: var(--ds-shadow-md), 0 0 16px rgba(16, 185, 129, 0.4);
    }

    /* ── Refuse (Danger) ── */
    .ds-btn--refuse {
      background: var(--ds-error);
      color: #ffffff;
      box-shadow: var(--ds-shadow-sm);
    }
    .ds-btn--refuse:hover:not(:disabled) {
      background: #dc2626; /* darker error */
      box-shadow: var(--ds-shadow-md), 0 0 16px rgba(239, 68, 68, 0.4);
    }

    /* ── Cancel (Subtle) ── */
    .ds-btn--cancel {
      background: var(--ds-bg-subtle);
      color: var(--ds-text-secondary);
    }
    .ds-btn--cancel:hover:not(:disabled) {
      background: var(--ds-bg-muted);
      color: var(--ds-text-primary);
    }

    /* ── Outline ── */
    .ds-btn--outline {
      background: transparent;
      border-color: var(--ds-border-default);
      color: var(--ds-text-primary);
    }
    .ds-btn--outline:hover:not(:disabled) {
      border-color: var(--ds-accent);
      color: var(--ds-accent);
      background: var(--ds-accent-subtle);
    }

    /* ── Loading spinner ── */
    .ds-btn--loading {
      color: transparent !important;
    }

    .spinner {
      position: absolute;
      width: 18px;
      height: 18px;
      border: 2px solid var(--ds-accent-text);
      border-top-color: transparent;
      border-radius: 50%;
      animation: var(--ds-anim-spin);
    }

    .ds-btn--cancel .spinner,
    .ds-btn--outline .spinner {
      border-color: var(--ds-text-primary);
      border-top-color: transparent;
    }
  `],
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('action');
  readonly size = input<ButtonSize>('md');
  readonly disabled = input(false);
  readonly loading = input(false);
}
