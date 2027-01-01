import { InjectionToken } from '@angular/core';
import { SummaryPeriod } from '../models/financial-summary.model';
import { FinancialSummaryDto } from './financial-summary.dto';

export interface FinancialSummaryRepository {
  getSummary(period: SummaryPeriod): Promise<FinancialSummaryDto>;
}

export const FINANCIAL_SUMMARY_REPOSITORY = new InjectionToken<FinancialSummaryRepository>(
  'FINANCIAL_SUMMARY_REPOSITORY',
);
