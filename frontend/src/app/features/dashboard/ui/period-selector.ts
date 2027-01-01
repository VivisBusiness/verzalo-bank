import { Component, input, linkedSignal, output } from '@angular/core';
import { SummaryPeriod } from '../models/financial-summary.model';

@Component({
  selector: 'app-period-selector',
  template: `
    <label>
      <span>Periodo</span>
      <select
        [value]="selected()"
        aria-label="Seleccionar periodo del resumen"
        (change)="onChange($event)"
      >
        <option value="7d">Últimos 7 días</option>
        <option value="30d">Últimos 30 días</option>
        <option value="90d">Últimos 90 días</option>
      </select>
    </label>
  `,
  styles: `
    label {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }

    select {
      min-height: 38px;
      border: 1px solid transparent;
      border-radius: 8px;
      padding: 0 34px 0 10px;
      color: var(--vb-navy-800);
      background: var(--vb-surface);
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }
  `,
})
export class PeriodSelector {
  readonly period = input<SummaryPeriod>('30d');
  readonly periodChange = output<SummaryPeriod>();
  protected readonly selected = linkedSignal(() => this.period());

  protected onChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SummaryPeriod;
    this.selected.set(value);
    this.periodChange.emit(value);
  }
}
