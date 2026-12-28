import { inject, Injectable, signal } from '@angular/core';
import { DashboardWidgetsModel, mapDashboardWidgetsDto } from './dashboard-widgets.mapper';
import { DASHBOARD_WIDGETS_REPOSITORY } from './dashboard-widgets.repository';

export type DashboardWidgetsState =
  | { status: 'loading'; widgets: null }
  | { status: 'success'; widgets: DashboardWidgetsModel }
  | { status: 'empty'; widgets: null }
  | { status: 'error'; widgets: null; message: string };

@Injectable({ providedIn: 'root' })
export class DashboardWidgetsStore {
  private readonly repository = inject(DASHBOARD_WIDGETS_REPOSITORY);
  readonly state = signal<DashboardWidgetsState>({ status: 'loading', widgets: null });

  async load(): Promise<void> {
    this.state.set({ status: 'loading', widgets: null });
    try {
      const dto = await this.repository.getWidgets();
      const widgets = mapDashboardWidgetsDto(dto);
      this.state.set({ status: 'success', widgets });
    } catch {
      this.state.set({
        status: 'error',
        widgets: null,
        message: 'No pudimos cargar los accesos del dashboard.',
      });
    }
  }
}
