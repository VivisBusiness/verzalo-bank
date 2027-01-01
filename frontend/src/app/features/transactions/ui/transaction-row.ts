import { Component, input } from '@angular/core';
import { Icon } from '../../../shared/ui/icon/icon';
import { formatMoney } from '../../../shared/utils/money';
import { TransactionModel } from '../models/transaction.model';

@Component({
  selector: 'app-transaction-row',
  imports: [Icon],
  template: `
    <span
      class="transaction-icon"
      [class.credit]="transaction().movement.direction === 'credit'"
      aria-hidden="true"
    >
      <app-icon [name]="iconName()" [size]="18" />
    </span>
    <span class="transaction-copy">
      <strong>{{ transaction().description }}</strong>
      <small>{{ transaction().dateLabel }}</small>
    </span>
    <strong
      [class.credit]="transaction().movement.direction === 'credit'"
      [class.debit]="transaction().movement.direction === 'debit'"
    >
      {{ signedAmount() }}
    </strong>
  `,
  styles: `
    :host {
      min-height: 56px;
      display: grid;
      grid-template-columns: 36px minmax(0, 1fr) auto;
      align-items: center;
      gap: 10px;
    }

    .transaction-icon {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: #ed8052;
      background: #fff1e9;
    }

    .transaction-icon.credit {
      color: #18a76a;
      background: #e5f7ed;
    }

    .transaction-copy {
      display: grid;
      min-width: 0;
    }

    .transaction-copy strong,
    :host > strong {
      font-size: 12px;
    }

    .transaction-copy small {
      margin-top: 3px;
      color: var(--vb-text-muted);
      font-size: 11px;
    }

    .credit {
      color: var(--vb-success);
    }

    .debit {
      color: var(--vb-danger);
    }
  `,
})
export class TransactionRow {
  readonly transaction = input.required<TransactionModel>();
  protected readonly formatMoney = formatMoney;

  protected iconName(): 'send' | 'card' | 'phone' | 'transfer' {
    const kind = this.transaction().movement.kind;
    if (kind === 'deposit' || kind === 'income') return 'card';
    if (kind === 'payment') return 'phone';
    if (kind === 'transfer') return 'send';
    return 'transfer';
  }

  protected signedAmount(): string {
    const amount = this.transaction().amount;
    const formatted = formatMoney(amount);
    return amount.minorUnits >= 0
      ? `+ ${formatted}`
      : `- ${formatMoney({ ...amount, minorUnits: -amount.minorUnits })}`;
  }
}
