import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: '<ng-content />',
  host: {
    class: 'vb-card',
    '[class.elevated]': 'elevated()',
  },
  styles: `
    :host {
      display: block;
      min-width: 0;
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    :host(.elevated) {
      box-shadow: 0 14px 32px rgb(31 58 105 / 14%);
    }
  `,
})
export class Card {
  readonly elevated = input(false);
}
