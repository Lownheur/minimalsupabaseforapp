import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  template: `
    <div class="ds-dashboard-layout">
      <ng-content select="[sidebar]" />
      <div class="ds-dashboard-layout__main">
        <ng-content select="[topbar]" />
        <div class="ds-dashboard-layout__content">
          <ng-content />
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ds-dashboard-layout {
      display: flex;
      height: 100vh;
      width: 100vw;
      overflow: hidden;
      background: var(--ds-bg-app);
    }

    .ds-dashboard-layout__main {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      background: var(--ds-bg-app);
    }

    .ds-dashboard-layout__content {
      flex: 1;
      overflow-y: auto;
    }
  `]
})
export class DashboardLayoutComponent {}
