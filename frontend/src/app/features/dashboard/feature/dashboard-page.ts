import { Component } from '@angular/core';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';

@Component({
  imports: [EmptyState],
  template: `
    <app-empty-state title="Dashboard" description="El resumen de tu cuenta aparecerá aquí." />
  `,
  styles: `
    :host {
      display: grid;
      min-height: 320px;
    }
  `,
})
export class DashboardPage {}
