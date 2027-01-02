import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../shared/ui/card/card';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { Icon } from '../../../shared/ui/icon/icon';
import { Skeleton } from '../../../shared/ui/skeleton/skeleton';
import { formatMoney } from '../../../shared/utils/money';
import { AccountsSummaryModel, AccountModel } from '../models/account.model';
import { AccountRow } from './account-row';

@Component({
  selector: 'app-accounts-overview',
  imports: [Card, EmptyState, Icon, Skeleton, AccountRow, RouterLink],
  template: `
    <app-card [attr.aria-busy]="status() === 'loading'">
      <header>
        <h2>Mis cuentas</h2>
        <a class="text-action" routerLink="/accounts">
          Ver todas <app-icon name="arrow-right" [size]="16" />
        </a>
      </header>

      @switch (status()) {
        @case ('loading') {
          <div class="loading" aria-label="Cargando cuentas">
            <app-skeleton width="180px" height="28px" />
            <app-skeleton width="100%" height="68px" />
            <app-skeleton width="100%" height="68px" />
          </div>
        }
        @case ('error') {
          <app-empty-state
            [title]="message()"
            description="Intenta cargar nuevamente tus cuentas."
          />
          <button class="retry" type="button" (click)="retry.emit()">Reintentar</button>
        }
        @case ('empty') {
          <app-empty-state title="Aún no tienes cuentas" />
        }
        @case ('success') {
          <div class="summary">
            @if (summary(); as summary) {
              <strong class="total">
                {{ hidden() ? '••••••' : formatMoney(summary.totalBalance) }}
              </strong>
              <button
                class="icon-action"
                type="button"
                [attr.aria-label]="hidden() ? 'Mostrar saldos' : 'Ocultar saldos'"
                [attr.aria-pressed]="hidden()"
                (click)="hidden.update((value) => !value)"
              >
                <app-icon name="eye" [size]="18" />
              </button>
            }
            @if (summary(); as summary) {
              <span class="change">
                {{ summary.changeDirection === 'up' ? '↑' : '↓' }}
                {{ summary.changePercentage }}% vs. mes anterior
              </span>
            }
          </div>
          <div class="accounts">
            @for (account of accounts(); track account.id) {
              <app-account-row [account]="account" [hidden]="hidden()" />
            }
          </div>
          <a class="detail-action" routerLink="/accounts">
            Ver detalle <app-icon name="arrow-right" [size]="16" />
          </a>
        }
      }
    </app-card>
  `,
  styles: `
    app-card {
      min-height: 268px;
      padding: 16px;
    }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    h2 {
      margin: 0;
      font-size: 15px;
    }

    button {
      cursor: pointer;
    }

    .text-action,
    .detail-action,
    .icon-action {
      border: 0;
      color: var(--vb-navy-800);
      background: transparent;
      text-decoration: none;
    }

    .text-action {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 800;
    }

    .summary {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      margin: 8px 0;
    }

    .total {
      font-size: 21px;
    }

    .icon-action {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
    }

    .change {
      grid-column: 1 / -1;
      margin-top: 4px;
      color: var(--vb-success);
      font-size: 12px;
      font-weight: 800;
    }

    .accounts {
      display: grid;
      gap: 8px;
    }

    .detail-action,
    .retry {
      width: 100%;
      min-height: 44px;
      margin-top: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border: 1px solid var(--vb-border);
      border-radius: 9px;
      background: var(--vb-surface);
      color: var(--vb-navy-800);
      font-weight: 800;
    }

    .loading {
      display: grid;
      gap: 10px;
    }
  `,
})
export class AccountsOverview {
  readonly status = input<'loading' | 'success' | 'empty' | 'error'>('loading');
  readonly summary = input<AccountsSummaryModel>();
  readonly accounts = input<readonly AccountModel[]>([]);
  readonly message = input('No pudimos cargar tus cuentas.');
  readonly retry = output<void>();
  protected readonly hidden = signal(false);
  protected readonly formatMoney = formatMoney;
}
