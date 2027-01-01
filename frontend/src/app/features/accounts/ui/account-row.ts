import { Component, input } from '@angular/core';
import { AccountModel } from '../models/account.model';
import { Icon } from '../../../shared/ui/icon/icon';
import { formatMoney } from '../../../shared/utils/money';

@Component({
  selector: 'app-account-row',
  imports: [Icon],
  template: `
    <span class="account-icon" [class.savings]="account().kind === 'savings'" aria-hidden="true">
      <app-icon [name]="account().kind === 'checking' ? 'card' : 'grid'" [size]="20" />
    </span>
    <span class="account-copy">
      <strong>{{ account().name }}</strong>
      <small>{{ account().maskedNumber }}</small>
    </span>
    <strong class="balance">{{ hidden() ? '••••••' : formatMoney(account().balance) }}</strong>
  `,
  styles: `
    :host {
      min-height: 68px;
      display: grid;
      grid-template-columns: 38px minmax(0, 1fr) auto;
      align-items: center;
      gap: 10px;
      border-radius: 10px;
      padding: 8px 10px;
      background: #f7f9fd;
    }

    .account-icon {
      width: 38px;
      height: 38px;
      display: grid;
      place-items: center;
      border-radius: 8px;
      color: #fff;
      background: linear-gradient(135deg, #6d33c9, #4f89f3);
    }

    .account-icon.savings {
      color: #fff;
      background: #4c8df0;
    }

    .account-copy {
      display: grid;
      min-width: 0;
    }

    .account-copy strong,
    .balance {
      font-size: 13px;
    }

    .account-copy small {
      margin-top: 3px;
      color: var(--vb-text-muted);
      font-size: 11px;
    }

    .balance {
      white-space: nowrap;
    }
  `,
})
export class AccountRow {
  readonly account = input.required<AccountModel>();
  readonly hidden = input(false);
  protected readonly formatMoney = formatMoney;
}
