import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button
      class="theme-toggle"
      (click)="themeService.toggle()"
      [attr.aria-label]="themeService.theme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
    >
      <div class="toggle-track">
        <div class="toggle-thumb" [class.dark]="themeService.theme() === 'dark'">
          <!-- Sun icon -->
          <svg
            class="icon sun"
            [class.active]="themeService.theme() === 'light'"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <!-- Moon icon -->
          <svg
            class="icon moon"
            [class.active]="themeService.theme() === 'dark'"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </div>
      </div>
    </button>
  `,
  styles: [`
    .theme-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      outline: none;
    }

    .toggle-track {
      width: 56px;
      height: 30px;
      background: var(--ds-bg-subtle);
      border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-full);
      position: relative;
      transition: background var(--ds-transition-base), border-color var(--ds-transition-base);
    }

    .theme-toggle:hover .toggle-track {
      border-color: var(--ds-accent);
      box-shadow: var(--ds-shadow-glow);
    }

    .toggle-thumb {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 22px;
      height: 22px;
      background: var(--ds-bg-surface);
      border-radius: var(--ds-radius-full);
      box-shadow: var(--ds-shadow-sm);
      transition: transform var(--ds-transition-base), background var(--ds-transition-base);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .toggle-thumb.dark {
      transform: translateX(26px);
      background: var(--ds-accent);
    }

    .icon {
      width: 14px;
      height: 14px;
      position: absolute;
      transition: opacity var(--ds-transition-base), transform var(--ds-transition-base);
      opacity: 0;
      transform: scale(0.5) rotate(-30deg);
    }

    .icon.active {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }

    .sun {
      color: var(--ds-warning);
    }

    .moon {
      color: var(--ds-accent-text);
    }
  `],
})
export class ThemeToggleComponent {
  protected readonly themeService = inject(ThemeService);
}
