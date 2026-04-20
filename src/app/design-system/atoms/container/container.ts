import { Component } from '@angular/core';

@Component({
  selector: 'app-container',
  standalone: true,
  template: `<div class="ds-container">
    <ng-content></ng-content>
  </div>`,
  styles: [`
    .ds-container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--ds-space-8);
    }
  `]
})
export class ContainerComponent { }
