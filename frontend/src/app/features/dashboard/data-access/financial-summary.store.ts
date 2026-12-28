import { inject, Injectable, signal } from '@angular/core';
import { FinancialSummaryModel, SummaryPeriod } from '../models/financial-summary.model';
import { mapFinancialSummaryDto } from './financial-summary.mapper';
import { FINANCIAL_SUMMARY_REPOSITORY } from './financial-summary.repository';

export type FinancialSummaryState =
  | { status: 'loading'; summary: null }
  | { status: 'success'; summary: FinancialSummaryModel }
  | { status: 'empty'; summary: null }
  | { status: 'error'; summary: null; message: string };

@Injectable({ providedIn: 'root' })
export class FinancialSummaryStore {
  private readonly repository = inject(FINANCIAL_SUMMARY_REPOSITORY);
  readonly period = signal<SummaryPeriod>('30d');
  readonly state = signal<FinancialSummaryState>({ status: 'loading', summary: null });

  async load(period: SummaryPeriod = this.period()): Promise<void> {
    this.period.set(period);
    this.state.set({ status: 'loading', summary: null });
    try {
      const dto = await this.repository.getSummary(period);
      const summary = mapFinancialSummaryDto(dto);
      if (summary.points.length === 0) {
        this.state.set({ status: 'empty', summary: null });
        return;
      }
      this.state.set({ status: 'success', summary });
    } catch {
      this.state.set({
        status: 'error',
        summary: null,
        message: 'No pudimos cargar el resumen financiero.',
      });
    }
  }
}
