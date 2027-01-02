import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { SummaryPeriod } from '../models/financial-summary.model';
import { FinancialSummaryDto } from './financial-summary.dto';
import { FinancialSummaryRepository } from './financial-summary.repository';

@Injectable()
export class ApiFinancialSummaryRepository implements FinancialSummaryRepository {
  private readonly http = inject(HttpClient);

  getSummary(period: SummaryPeriod): Promise<FinancialSummaryDto> {
    const params = new HttpParams().set('period', period);
    return firstValueFrom(
      this.http.get<FinancialSummaryDto>('/api/dashboard/summary', { params }),
    );
  }
}
