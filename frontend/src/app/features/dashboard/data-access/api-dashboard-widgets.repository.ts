import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DashboardWidgetsDto } from './dashboard-widgets.dto';
import { DashboardWidgetsRepository } from './dashboard-widgets.repository';

@Injectable()
export class ApiDashboardWidgetsRepository implements DashboardWidgetsRepository {
  private readonly http = inject(HttpClient);

  getWidgets(): Promise<DashboardWidgetsDto> {
    return firstValueFrom(this.http.get<DashboardWidgetsDto>('/api/dashboard/widgets'));
  }
}
