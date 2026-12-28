import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmptyState } from '../empty-state/empty-state';

@Component({
  imports: [EmptyState],
  template: `
    <app-empty-state
      [title]="title"
      description="Esta sección estará disponible en una fase posterior."
    />
  `,
  styles: `
    :host {
      display: grid;
      min-height: 320px;
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      background: var(--vb-surface);
    }
  `,
})
export class FeaturePlaceholder {
  private readonly route = inject(ActivatedRoute);
  protected readonly title = this.route.snapshot.data['title'] as string;
}
