import { Component, input } from '@angular/core';

@Component({
  selector: 'app-row',
  standalone: true,
  template: `<ng-content></ng-content>`,
  styles: [`
    :host {
      display: flex;
      flex-direction: row;
    }
  `],
  host: {
    '[style.gap]': "'var(--ds-space-' + gap() + ')'",
    '[style.align-items]': "align()",
    '[style.justify-content]': "justify()",
    '[style.flex-wrap]': "wrap() ? 'wrap' : 'nowrap'",
  }
})
export class RowComponent {
  readonly gap = input('0');
  readonly align = input('flex-start');
  readonly justify = input('flex-start');
  readonly wrap = input(false);
}
