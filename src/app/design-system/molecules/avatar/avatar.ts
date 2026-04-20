import { Component, input, output } from '@angular/core';
import { StackComponent } from '../../atoms/stack/stack';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [StackComponent],
  template: `
    <app-stack class="ds-avatar-wrapper">
      <button class="ds-avatar" (click)="avatarClick.emit($event)">
        {{ initials() }}
      </button>

      @if (menuOpen()) {
        <app-stack class="ds-avatar-menu" (click)="$event.stopPropagation()">
          <ng-content />
        </app-stack>
      }
    </app-stack>
  `,
  styles: [`
    .ds-avatar-wrapper {
      position: relative;
    }

    .ds-avatar {
      width: 36px;
      height: 36px;
      border-radius: var(--ds-radius-full);
      background: var(--ds-gradient-brand);
      color: white;
      border: none;
      cursor: pointer;
      font-family: var(--ds-font-sans);
      font-weight: var(--ds-font-bold);
      font-size: var(--ds-text-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform var(--ds-transition-base), box-shadow var(--ds-transition-base);
      box-shadow: var(--ds-shadow-sm);
    }

    .ds-avatar:hover {
      transform: scale(1.08);
      box-shadow: var(--ds-shadow-md);
    }

    .ds-avatar-menu {
      position: absolute;
      top: calc(100% + var(--ds-space-2));
      right: 0;
      background: var(--ds-bg-surface);
      border: 1px solid var(--ds-border-default);
      border-radius: var(--ds-radius-md);
      box-shadow: var(--ds-shadow-lg);
      padding: var(--ds-space-2);
      min-width: 140px;
      z-index: var(--ds-z-dropdown);
      animation: var(--ds-anim-drop-in);
    }
  `]
})
export class AvatarComponent {
  readonly initials = input('U');
  readonly menuOpen = input(false);
  readonly avatarClick = output<Event>();
}
