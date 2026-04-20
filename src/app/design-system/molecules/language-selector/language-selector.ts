import { Component, inject, signal } from '@angular/core';
import { I18nService, Lang } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  template: `
    <div class="lang-selector" (click)="$event.stopPropagation()">
      <button
        class="lang-trigger"
        (click)="open.set(!open())"
        [attr.aria-expanded]="open()"
        aria-haspopup="listbox"
      >
        <svg class="globe-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span class="lang-label">{{ i18n.currentLabel() }}</span>
        <svg class="chevron" [class.rotated]="open()" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      @if (open()) {
        <div class="lang-dropdown" role="listbox">
          @for (lang of i18n.availableLanguages; track lang.code) {
            <button
              class="lang-option"
              [class.active]="i18n.lang() === lang.code"
              role="option"
              [attr.aria-selected]="i18n.lang() === lang.code"
              (click)="selectLang(lang.code)"
            >
              <span class="lang-flag">{{ lang.code === 'fr' ? '🇫🇷' : '🇬🇧' }}</span>
              <span>{{ lang.label }}</span>
              @if (i18n.lang() === lang.code) {
                <svg class="check-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  host: {
    '(document:click)': 'open.set(false)',
  },
  styles: [`
    .lang-selector {
      position: relative;
    }

    .lang-trigger {
      display: flex;
      align-items: center;
      gap: var(--ds-space-2);
      padding: var(--ds-space-2) var(--ds-space-3);
      background: var(--ds-bg-surface);
      border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-lg);
      color: var(--ds-text-primary);
      font-family: var(--ds-font-sans);
      font-size: var(--ds-text-sm);
      font-weight: var(--ds-font-medium);
      cursor: pointer;
      transition: all var(--ds-transition-base);
      white-space: nowrap;
    }

    .lang-trigger:hover {
      border-color: var(--ds-accent);
      box-shadow: var(--ds-shadow-glow);
    }

    .globe-icon {
      width: 16px;
      height: 16px;
      color: var(--ds-text-muted);
    }

    .lang-label {
      min-width: 56px;
    }

    .chevron {
      width: 14px;
      height: 14px;
      color: var(--ds-text-muted);
      transition: transform var(--ds-transition-fast);
    }

    .chevron.rotated {
      transform: rotate(180deg);
    }

    .lang-dropdown {
      position: absolute;
      top: calc(100% + var(--ds-space-2));
      right: 0;
      min-width: 100%;
      background: var(--ds-bg-surface);
      border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-lg);
      box-shadow: var(--ds-shadow-lg);
      z-index: var(--ds-z-dropdown);
      padding: var(--ds-space-1);
      animation: var(--ds-anim-drop-in);
    }

    .lang-option {
      display: flex;
      align-items: center;
      gap: var(--ds-space-2);
      width: 100%;
      padding: var(--ds-space-2) var(--ds-space-3);
      border: none;
      background: none;
      color: var(--ds-text-primary);
      font-family: var(--ds-font-sans);
      font-size: var(--ds-text-sm);
      border-radius: var(--ds-radius-md);
      cursor: pointer;
      transition: background var(--ds-transition-fast);
      white-space: nowrap;
    }

    .lang-option:hover {
      background: var(--ds-accent-subtle);
    }

    .lang-option.active {
      color: var(--ds-accent);
      font-weight: var(--ds-font-semibold);
    }

    .lang-flag {
      font-size: 1.1em;
    }

    .check-icon {
      width: 14px;
      height: 14px;
      margin-left: auto;
      color: var(--ds-accent);
    }
  `],
})
export class LanguageSelectorComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly open = signal(false);

  selectLang(lang: Lang): void {
    this.i18n.setLang(lang);
    this.open.set(false);
  }
}
