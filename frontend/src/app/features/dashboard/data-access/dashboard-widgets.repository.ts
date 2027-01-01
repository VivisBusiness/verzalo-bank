import { InjectionToken } from '@angular/core';
import { DashboardWidgetsDto } from './dashboard-widgets.dto';

export interface DashboardWidgetsRepository {
  getWidgets(): Promise<DashboardWidgetsDto>;
}

export const DASHBOARD_WIDGETS_REPOSITORY = new InjectionToken<DashboardWidgetsRepository>(
  'DASHBOARD_WIDGETS_REPOSITORY',
);
