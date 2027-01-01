import { Component, input } from '@angular/core';

export type BadgeTone = 'neutral' | 'success' | 'danger' | 'info';

@Component({
  selector: 'app-badge',
  template: '<ng-content />',
  host: {
    '[class.neutral]': 'tone() === "neutral"',
    '[class.success]': 'tone() === "success"',
    '[class.danger]': 'tone() === "danger"',
    '[class.info]': 'tone() === "info"',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 12px;
      font-weight: 800;
      line-height: 1;
    }

    :host(.neutral) {
      color: var(--vb-text-muted);
      background: var(--vb-surface-muted);
    }

    :host(.success) {
      color: #087b49;
      background: #daf5e8;
    }

    :host(.danger) {
      color: #ba3342;
      background: #ffe7ea;
    }

    :host(.info) {
      color: var(--vb-navy-800);
      background: var(--vb-blue-100);
    }
  `,
})
export class Badge {
  readonly tone = input<BadgeTone>('neutral');
}
