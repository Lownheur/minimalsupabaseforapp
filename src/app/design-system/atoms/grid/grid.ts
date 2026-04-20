import { Component, input } from '@angular/core';

@Component({
  selector: 'app-grid',
  standalone: true,
  template: `<div class="ds-grid" 
    [style.gap]="'var(--ds-space-' + gap() + ')'" 
    [style.grid-template-columns]="columns()">
    <ng-content></ng-content>
  </div>`,
  styles: [`
    .ds-grid {
      display: grid;
    }
  `]
})
export class GridComponent {
  readonly gap = input('6');
  readonly columns = input('repeat(auto-fit, minmax(250px, 1fr))');
}
