import { Component, input, output } from '@angular/core';
import { RowComponent } from '../../atoms/row/row';
import { StackComponent } from '../../atoms/stack/stack';
import { HeadingComponent } from '../../atoms/heading/heading';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RowComponent, StackComponent, HeadingComponent],
  template: `
    <app-stack class="ds-sidebar" [class.ds-sidebar--collapsed]="collapsed()">
      <app-row class="ds-sidebar__header" align="center" [justify]="collapsed() ? 'center' : 'space-between'">
        @if (!collapsed()) {
          <app-heading level="2" variant="brand">{{ title() }}</app-heading>
        }
        <button class="ds-sidebar__toggle" (click)="toggle.emit()">
          @if (!collapsed()) {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 17l-5-5 5-5"/><path d="M18 17l-5-5 5-5"/></svg>
          } @else {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 17l5-5-5-5"/><path d="M6 17l5-5-5-5"/></svg>
          }
        </button>
      </app-row>

      <app-stack class="ds-sidebar__nav" gap="2">
        <ng-content />
      </app-stack>
    </app-stack>
  `,
  styles: [`
    .ds-sidebar {
      width: var(--ds-sidebar-width);
      min-width: var(--ds-sidebar-width);
      background: var(--ds-bg-surface);
      border-right: 1px solid var(--ds-border-default);
      transition: width var(--ds-transition-slow), min-width var(--ds-transition-slow);
      overflow: hidden;
      height: 100%;
    }

    .ds-sidebar--collapsed {
      width: var(--ds-sidebar-collapsed-width);
      min-width: var(--ds-sidebar-collapsed-width);
    }

    .ds-sidebar__header {
      height: var(--ds-navbar-height);
      padding: 0 var(--ds-space-4);
      border-bottom: 1px solid var(--ds-border-default);
      flex-shrink: 0;
    }

    .ds-sidebar__toggle {
      background: none;
      border: none;
      color: var(--ds-text-secondary);
      cursor: pointer;
      width: 32px;
      height: 32px;
      border-radius: var(--ds-radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all var(--ds-transition-base);
      flex-shrink: 0;
    }

    .ds-sidebar__toggle:hover {
      background: var(--ds-bg-subtle);
      color: var(--ds-text-primary);
    }

    .ds-sidebar__nav {
      padding: var(--ds-space-3);
      flex: 1;
      overflow-y: auto;
    }
  `]
})
export class SidebarComponent {
  readonly title = input('AcmeApp');
  readonly collapsed = input(false);
  readonly toggle = output();
}
