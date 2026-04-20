import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `<header class="ds-header">
    <div class="ds-header-inner">
      <ng-content></ng-content>
    </div>
  </header>`,
  styles: [`
    .ds-header {
      background-color: var(--ds-bg-app);
      border-bottom: 1px solid var(--ds-border-default);
      position: sticky;
      top: 0;
      z-index: 10;
    }
    .ds-header-inner {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--ds-space-4) var(--ds-space-8);
    }
  `]
})
export class HeaderComponent { }
