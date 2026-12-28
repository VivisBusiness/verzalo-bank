import { Component, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonTone = 'default' | 'danger';

@Component({
  selector: 'app-button',
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      [attr.aria-label]="ariaLabel()"
      [class.primary]="variant() === 'primary'"
      [class.secondary]="variant() === 'secondary'"
      [class.ghost]="variant() === 'ghost'"
      [class.danger]="tone() === 'danger'"
      (click)="clicked.emit()"
    >
      <ng-content />
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    button {
      min-height: 44px;
      border: 0;
      border-radius: 10px;
      padding: 10px 16px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      font-weight: 700;
      transition:
        background-color 160ms ease,
        border-color 160ms ease,
        transform 160ms ease;
    }

    button:active {
      transform: translateY(1px);
    }

    button:disabled {
      cursor: not-allowed;
      opacity: 0.55;
    }

    .primary {
      color: #fff;
      background: var(--vb-navy-800);
    }

    .secondary {
      color: var(--vb-navy-800);
      border: 1px solid var(--vb-border);
      background: var(--vb-surface);
    }

    .ghost {
      color: var(--vb-navy-800);
      background: transparent;
    }

    .danger {
      color: #fff;
      background: var(--vb-danger);
    }
  `,
})
export class Button {
  readonly variant = input<ButtonVariant>('secondary');
  readonly tone = input<ButtonTone>('default');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly ariaLabel = input<string>();
  readonly clicked = output<void>();
}
