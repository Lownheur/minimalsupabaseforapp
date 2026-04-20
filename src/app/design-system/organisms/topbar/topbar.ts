import { Component } from '@angular/core';
import { RowComponent } from '../../atoms/row/row';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RowComponent],
  template: `
    <app-row class="ds-topbar" justify="flex-end" align="center">
      <app-row gap="3" align="center">
        <ng-content />
      </app-row>
    </app-row>
  `,
  styles: [`
    .ds-topbar {
      height: var(--ds-navbar-height);
      padding: 0 var(--ds-space-6);
      border-bottom: 1px solid var(--ds-border-default);
      background: var(--ds-bg-surface-overlay);
      backdrop-filter: blur(var(--ds-glass-blur));
      flex-shrink: 0;
    }
  `]
})
export class TopbarComponent {}
