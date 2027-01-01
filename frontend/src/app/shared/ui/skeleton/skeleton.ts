import { Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  template: '',
  host: {
    '[style.width]': 'width()',
    '[style.height]': 'height()',
    'aria-hidden': 'true',
  },
  styles: `
    :host {
      display: block;
      border-radius: var(--vb-radius-sm);
      background: linear-gradient(90deg, #edf1f7 25%, #f7f9fc 50%, #edf1f7 75%);
      background-size: 200% 100%;
      animation: vb-shimmer 1.25s ease-in-out infinite;
    }

    @keyframes vb-shimmer {
      from {
        background-position: 200% 0;
      }
      to {
        background-position: -200% 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host {
        animation: none;
      }
    }
  `,
})
export class Skeleton {
  readonly width = input('100%');
  readonly height = input('16px');
}
