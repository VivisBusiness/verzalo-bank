import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty-state">
      <strong>{{ title() }}</strong>
      @if (description()) {
        <p>{{ description() }}</p>
      }
      <ng-content />
    </div>
  `,
  styles: `
    .empty-state {
      min-height: 160px;
      display: grid;
      place-content: center;
      gap: 8px;
      text-align: center;
      color: var(--vb-text-muted);
    }

    strong {
      color: var(--vb-text);
      font-size: 16px;
    }

    p {
      margin: 0;
      max-width: 360px;
    }
  `,
})
export class EmptyState {
  readonly title = input('No hay información disponible');
  readonly description = input<string>();
}
