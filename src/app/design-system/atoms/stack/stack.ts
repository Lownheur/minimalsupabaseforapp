import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stack',
  standalone: true,
  template: `<ng-content></ng-content>`,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
    }
  `],
  host: {
    '[style.gap]': "'var(--ds-space-' + gap() + ')'",
    '[style.align-items]': "align()",
    '[style.justify-content]': "justify()",
  }
})
export class StackComponent {
  readonly gap = input('4');
  readonly align = input('stretch'); 
  readonly justify = input('flex-start');
}
