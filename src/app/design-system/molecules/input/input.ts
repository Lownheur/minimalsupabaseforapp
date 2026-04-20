import { Component, input, model, signal } from '@angular/core';

@Component({
  selector: 'app-input',
  standalone: true,
  template: `
    <div class="ds-input-wrapper" [class.ds-input--error]="error()" [class.ds-input--disabled]="disabled()">
      @if (label()) {
        <label class="ds-input-label">{{ label() }}</label>
      }
      <div class="ds-input-container">
        @if (icon()) {
          <svg class="ds-input-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        }
        <input
          class="ds-input"
          [class.has-icon]="icon()"
          [class.has-toggle]="type() === 'password'"
          [type]="actualType()"
          [placeholder]="placeholder()"
          [disabled]="disabled()"
          [value]="value()"
          (input)="onInput($event)"
        />
        @if (type() === 'password') {
          <button type="button" class="ds-input-toggle" (click)="togglePasswordVisibility()" tabindex="-1">
            @if (passwordVisible()) {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            }
          </button>
        }
      </div>
      @if (error() && errorMessage()) {
        <span class="ds-input-error">{{ errorMessage() }}</span>
      }
    </div>
  `,
  styles: [`
    .ds-input-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--ds-space-1);
      width: 100%;
    }

    .ds-input-label {
      font-family: var(--ds-font-sans);
      font-size: var(--ds-text-sm);
      font-weight: var(--ds-font-medium);
      color: var(--ds-text-primary);
    }

    .ds-input-container {
      position: relative;
      display: flex;
      align-items: center;
    }

    .ds-input-icon {
      position: absolute;
      left: var(--ds-space-3);
      width: 16px;
      height: 16px;
      color: var(--ds-text-muted);
      pointer-events: none;
    }

    .ds-input {
      width: 100%;
      padding: var(--ds-space-2) var(--ds-space-4);
      font-family: var(--ds-font-sans);
      font-size: var(--ds-text-sm);
      color: var(--ds-text-primary);
      background: var(--ds-bg-surface);
      border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-lg);
      outline: none;
      transition: all var(--ds-transition-base);
      height: 40px;
    }

    .ds-input.has-icon {
      padding-left: calc(var(--ds-space-3) + 16px + var(--ds-space-2));
    }

    .ds-input.has-toggle {
      padding-right: calc(var(--ds-space-3) + 18px + var(--ds-space-2));
    }

    .ds-input::placeholder {
      color: var(--ds-text-muted);
    }

    .ds-input:focus {
      border-color: var(--ds-accent);
      box-shadow: 0 0 0 3px var(--ds-accent-subtle);
    }

    .ds-input:hover:not(:focus):not(:disabled) {
      border-color: var(--ds-border-strong);
    }

    .ds-input--error .ds-input {
      border-color: var(--ds-error);
    }

    .ds-input--error .ds-input:focus {
      box-shadow: 0 0 0 3px var(--ds-error-subtle);
    }

    .ds-input--disabled .ds-input {
      opacity: 0.5;
      cursor: not-allowed;
      background: var(--ds-bg-muted);
    }

    .ds-input-error {
      font-family: var(--ds-font-sans);
      font-size: var(--ds-text-xs);
      color: var(--ds-error);
    }

    .ds-input-toggle {
      position: absolute;
      right: var(--ds-space-3);
      background: none;
      border: none;
      cursor: pointer;
      color: var(--ds-text-muted);
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color var(--ds-transition-base);
    }

    .ds-input-toggle:hover {
      color: var(--ds-text-primary);
    }
  `],
})
export class InputComponent {
  readonly label = input('');
  readonly placeholder = input('');
  readonly type = input('text');
  readonly error = input(false);
  readonly errorMessage = input('');
  readonly disabled = input(false);
  readonly icon = input(false);

  readonly value = model<string>('');
  readonly passwordVisible = signal(false);

  actualType() {
    if (this.type() === 'password' && this.passwordVisible()) {
      return 'text';
    }
    return this.type();
  }

  togglePasswordVisibility() {
    this.passwordVisible.update(v => !v);
  }

  onInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.value.set(inputElement.value);
  }
}
