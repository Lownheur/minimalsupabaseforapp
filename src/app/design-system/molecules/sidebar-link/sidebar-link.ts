import { Component, input } from '@angular/core';

@Component({
  selector: 'app-sidebar-link',
  standalone: true,
  template: `
    <a class="ds-sidebar-link"
       [class.ds-sidebar-link--active]="active()"
       [class.ds-sidebar-link--collapsed]="collapsed()">
      <span class="ds-sidebar-link__icon">
        <ng-content select="[icon]" />
      </span>
      @if (!collapsed()) {
        <span class="ds-sidebar-link__label">
          <ng-content />
        </span>
      }
    </a>
  `,
  styles: [`
    .ds-sidebar-link {
      display: flex;
      align-items: center;
      gap: var(--ds-space-3);
      padding: var(--ds-space-2) var(--ds-space-3);
      border-radius: var(--ds-radius-lg);
      color: var(--ds-text-tertiary);
      text-decoration: none;
      font-family: var(--ds-font-sans);
      font-size: var(--ds-text-sm);
      font-weight: var(--ds-font-medium);
      cursor: pointer;
      transition: all var(--ds-transition-base);
      white-space: nowrap;
    }

    .ds-sidebar-link--collapsed {
      justify-content: center;
      padding: var(--ds-space-2);
    }

    .ds-sidebar-link:hover {
      color: var(--ds-text-primary);
      background: var(--ds-bg-subtle);
    }

    .ds-sidebar-link:hover .ds-sidebar-link__icon {
      color: var(--ds-accent);
    }

    .ds-sidebar-link--active {
      color: var(--ds-accent);
      background: var(--ds-accent-subtle);
    }

    .ds-sidebar-link--active:hover {
      background: var(--ds-accent-muted);
    }

    .ds-sidebar-link__icon {
      flex-shrink: 0;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--ds-radius-md);
      transition: color var(--ds-transition-base);
    }

    .ds-sidebar-link--active .ds-sidebar-link__icon {
      color: var(--ds-accent);
    }

    .ds-sidebar-link__label {
      line-height: 1.2;
    }
  `]
})
export class SidebarLinkComponent {
  readonly active = input(false);
  readonly collapsed = input(false);
}
