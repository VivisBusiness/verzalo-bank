import { Component, input } from '@angular/core';
import { formatMoney, Money } from '../../../shared/utils/money';

@Component({
  selector: 'app-summary-metrics',
  template: `
    <dl>
      <div>
        <dt><span class="dot income" aria-hidden="true"></span>Ingresos</dt>
        <dd>{{ formatMoney(income()) }}</dd>
      </div>
      <div>
        <dt><span class="dot expense" aria-hidden="true"></span>Gastos</dt>
        <dd>{{ formatMoney(expenses()) }}</dd>
      </div>
      <div>
        <dt><span class="dot net" aria-hidden="true"></span>Balance Neto</dt>
        <dd>{{ formatMoney(netBalance()) }}</dd>
      </div>
    </dl>
  `,
  styles: `
    dl {
      display: grid;
      gap: 14px;
      margin: 0;
    }

    dl div {
      display: grid;
      gap: 4px;
    }

    dt {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--vb-text-muted);
      font-size: 12px;
    }

    dd {
      margin: 0 0 0 16px;
      font-size: 14px;
      font-weight: 800;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    .income {
      background: #18a76a;
    }

    .expense {
      background: #ef8068;
    }

    .net {
      background: #397fe4;
    }
  `,
})
export class SummaryMetrics {
  readonly income = input.required<Money>();
  readonly expenses = input.required<Money>();
  readonly netBalance = input.required<Money>();
  protected readonly formatMoney = formatMoney;
}
