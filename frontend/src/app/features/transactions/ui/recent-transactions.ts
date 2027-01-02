import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../shared/ui/card/card';
import { EmptyState } from '../../../shared/ui/empty-state/empty-state';
import { Icon } from '../../../shared/ui/icon/icon';
import { Skeleton } from '../../../shared/ui/skeleton/skeleton';
import { TransactionModel } from '../models/transaction.model';
import { TransactionRow } from './transaction-row';

@Component({
  selector: 'app-recent-transactions',
  imports: [Card, EmptyState, Icon, Skeleton, TransactionRow, RouterLink],
  template: `
    <app-card [attr.aria-busy]="status() === 'loading'">
      <header>
        <h2>Movimientos recientes</h2>
        <a class="text-action" routerLink="/movements">
          Ver todos <app-icon name="arrow-right" [size]="16" />
        </a>
      </header>

      @switch (status()) {
        @case ('loading') {
          <div class="loading" aria-label="Cargando movimientos">
            <app-skeleton width="100%" height="56px" />
            <app-skeleton width="100%" height="56px" />
            <app-skeleton width="100%" height="56px" />
          </div>
        }
        @case ('error') {
          <app-empty-state
            [title]="message()"
            description="Intenta cargar nuevamente tus movimientos."
          />
          <button class="retry" type="button" (click)="retry.emit()">Reintentar</button>
        }
        @case ('empty') {
          <app-empty-state title="No tienes movimientos recientes" />
        }
        @case ('success') {
          <div class="transactions">
            @for (transaction of transactions(); track transaction.id) {
              <app-transaction-row [transaction]="transaction" />
            }
          </div>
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
      margin-bottom: 8px;
    }

    h2 {
      margin: 0;
      font-size: 15px;
    }

    .text-action,
    .retry {
      border: 0;
      color: var(--vb-navy-800);
      background: transparent;
      cursor: pointer;
    }

    .text-action {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 800;
      text-decoration: none;
    }

    .transactions,
    .loading {
      display: grid;
      gap: 4px;
    }

    .retry {
      width: 100%;
      min-height: 44px;
      border: 1px solid var(--vb-border);
      border-radius: 9px;
      background: var(--vb-surface);
      font-weight: 800;
    }
  `,
})
export class RecentTransactions {
  readonly status = input<'loading' | 'success' | 'empty' | 'error'>('loading');
  readonly transactions = input<readonly TransactionModel[]>([]);
  readonly message = input('No pudimos cargar tus movimientos.');
  readonly retry = output<void>();
}
