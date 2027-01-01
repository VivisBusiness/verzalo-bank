import { Component, input, output } from '@angular/core';
import { Card } from '../../../shared/ui/card/card';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { Skeleton } from '../../../shared/ui/skeleton/skeleton';
import { FinancialSummaryModel, SummaryPeriod } from '../models/financial-summary.model';
import { BalanceChart } from './balance-chart';
import { PeriodSelector } from './period-selector';
import { SummaryMetrics } from './summary-metrics';

@Component({
  selector: 'app-financial-summary',
  imports: [Card, EmptyState, Skeleton, BalanceChart, PeriodSelector, SummaryMetrics],
  template: `
    <app-card [attr.aria-busy]="status() === 'loading'">
      <header>
        <h2>Resumen financiero</h2>
        <app-period-selector [period]="period()" (periodChange)="periodChange.emit($event)" />
      </header>

      @switch (status()) {
        @case ('loading') {
          <div class="loading" aria-label="Cargando resumen financiero">
            <app-skeleton width="100%" height="210px" />
          </div>
        }
        @case ('error') {
          <app-empty-state
            [title]="message()"
            description="Intenta cargar nuevamente el resumen."
          />
          <button class="retry" type="button" (click)="retry.emit()">Reintentar</button>
        }
        @case ('empty') {
          <app-empty-state title="No hay datos para este periodo" />
        }
        @case ('success') {
          @if (summary(); as summary) {
            <div class="summary-layout">
              <app-balance-chart [points]="summary.points" />
              <app-summary-metrics
                [income]="summary.income"
                [expenses]="summary.expenses"
                [netBalance]="summary.netBalance"
              />
            </div>
          }
        }
      }
    </app-card>
  `,
  styles: `
    app-card {
      min-height: 280px;
      padding: 16px;
    }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    h2 {
      margin: 0;
      font-size: 15px;
    }

    .summary-layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 150px;
      align-items: center;
      gap: 10px;
    }

    .retry {
      width: 100%;
      min-height: 44px;
      border: 1px solid var(--vb-border);
      border-radius: 9px;
      color: var(--vb-navy-800);
      background: var(--vb-surface);
      font-weight: 800;
      cursor: pointer;
    }

    @media (max-width: 720px) {
      .summary-layout {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class FinancialSummary {
  readonly status = input<'loading' | 'success' | 'empty' | 'error'>('loading');
  readonly summary = input<FinancialSummaryModel>();
  readonly period = input<SummaryPeriod>('30d');
  readonly message = input('No pudimos cargar el resumen financiero.');
  readonly periodChange = output<SummaryPeriod>();
  readonly retry = output<void>();
}
