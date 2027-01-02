import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransactionFilter } from '../data-access/transaction.dto';
import { TransactionsStore } from '../data-access/transactions.store';
import { TransactionRow } from '../ui/transaction-row';

@Component({
  imports: [TransactionRow],
  template: `
    <section class="page" aria-labelledby="movements-title">
      <header>
        <h1 id="movements-title">Movimientos</h1>
        <p>Busca y filtra tus operaciones. El demo permite consultar y exportar.</p>
      </header>

      <section class="filters" aria-label="Filtros de movimientos">
        <label>
          Buscar
          <input
            type="search"
            [value]="query()"
            placeholder="Descripción"
            (input)="updateQuery($event)"
          />
        </label>
        <label>
          Tipo
          <select [value]="kind()" (change)="updateKind($event)">
            <option value="">Todos</option>
            <option value="deposit">Depósitos</option>
            <option value="transfer">Transferencias</option>
            <option value="payment">Pagos</option>
            <option value="topup">Recargas</option>
          </select>
        </label>
        <label>
          Desde
          <input type="date" [value]="from()" (change)="updateFrom($event)" />
        </label>
        <label>
          Hasta
          <input type="date" [value]="to()" (change)="updateTo($event)" />
        </label>
        <div class="filter-actions">
          <button type="button" class="primary" (click)="applyFilters()">Aplicar filtros</button>
          <button type="button" class="secondary" (click)="resetFilters()">Limpiar</button>
        </div>
      </section>

      <section class="results" [attr.aria-busy]="store.state().status === 'loading'">
        <div class="results-heading">
          <h2>Resultados</h2>
          <button
            type="button"
            class="secondary"
            [disabled]="store.state().status !== 'success' || store.state().transactions.length === 0"
            (click)="exportCsv()"
          >
            Exportar CSV
          </button>
        </div>
        @switch (store.state().status) {
          @case ('loading') {
            <p role="status">Cargando movimientos…</p>
          }
          @case ('error') {
            <p class="error" role="alert">{{ message() }}</p>
            <button type="button" class="secondary" (click)="applyFilters()">Reintentar</button>
          }
          @case ('empty') {
            <p class="empty">No se encontraron movimientos con esos filtros.</p>
          }
          @case ('success') {
            <div class="rows">
              @for (transaction of store.state().transactions; track transaction.id) {
                <app-transaction-row [transaction]="transaction" />
              }
            </div>
          }
        }
      </section>
    </section>
  `,
  styles: `
    .page {
      display: grid;
      gap: 18px;
      max-width: 1050px;
      margin: 0 auto;
    }

    h1,
    h2,
    p {
      margin-top: 0;
    }

    h1 {
      margin-bottom: 6px;
      color: var(--vb-navy-950);
      font-size: 24px;
    }

    header p {
      margin-bottom: 0;
      color: var(--vb-text-muted);
    }

    .filters,
    .results {
      border: 1px solid var(--vb-border);
      border-radius: var(--vb-radius-md);
      padding: 18px;
      background: var(--vb-surface);
      box-shadow: var(--vb-shadow-card);
    }

    .filters {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      align-items: end;
      gap: 12px;
    }

    label {
      display: grid;
      gap: 6px;
      color: var(--vb-text);
      font-size: 13px;
      font-weight: 700;
    }

    input,
    select {
      min-width: 0;
      min-height: 42px;
      border: 1px solid var(--vb-border);
      border-radius: 8px;
      padding: 0 10px;
      color: var(--vb-text);
      background: #fff;
    }

    .filter-actions {
      display: flex;
      gap: 8px;
    }

    button {
      min-height: 42px;
      border-radius: 8px;
      padding: 0 13px;
      font-weight: 700;
      cursor: pointer;
    }

    .primary {
      border: 0;
      color: #fff;
      background: var(--vb-blue-600);
    }

    .secondary {
      border: 1px solid var(--vb-border);
      color: var(--vb-navy-800);
      background: #fff;
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .results-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }

    h2 {
      margin-bottom: 0;
      font-size: 17px;
    }

    .rows {
      display: grid;
      gap: 8px;
    }

    .empty {
      margin: 28px 0;
      color: var(--vb-text-muted);
      text-align: center;
    }

    .error {
      color: var(--vb-danger);
    }

    @media (max-width: 760px) {
      .filters {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 460px) {
      .filters {
        grid-template-columns: minmax(0, 1fr);
      }

      .filter-actions button {
        flex: 1;
      }
    }
  `,
})
export class MovementsPage implements OnInit {
  protected readonly store = inject(TransactionsStore);
  private readonly route = inject(ActivatedRoute);
  protected readonly query = signal('');
  protected readonly kind = signal<TransactionFilter['kind']>('');
  protected readonly from = signal('');
  protected readonly to = signal('');
  protected readonly message = computed(() => {
    const state = this.store.state();
    return state.status === 'error' ? state.message : '';
  });

  ngOnInit(): void {
    this.query.set(this.route.snapshot.queryParamMap.get('query') ?? '');
    this.applyFilters();
  }

  protected updateQuery(event: Event): void {
    if (event.target instanceof HTMLInputElement) this.query.set(event.target.value);
  }

  protected updateKind(event: Event): void {
    if (!(event.target instanceof HTMLSelectElement)) return;
    const value = event.target.value;
    if (value === '' || value === 'deposit' || value === 'transfer' || value === 'payment' || value === 'topup') {
      this.kind.set(value);
    }
  }

  protected updateFrom(event: Event): void {
    if (event.target instanceof HTMLInputElement) this.from.set(event.target.value);
  }

  protected updateTo(event: Event): void {
    if (event.target instanceof HTMLInputElement) this.to.set(event.target.value);
  }

  protected applyFilters(): void {
    void this.store.loadFiltered({
      query: this.query(),
      kind: this.kind(),
      from: this.from(),
      to: this.to(),
    });
  }

  protected resetFilters(): void {
    this.query.set('');
    this.kind.set('');
    this.from.set('');
    this.to.set('');
    this.applyFilters();
  }

  protected exportCsv(): void {
    const state = this.store.state();
    if (state.status !== 'success' || state.transactions.length === 0) return;
    const columns = ['Fecha', 'Descripción', 'Tipo', 'Dirección', 'Importe', 'Moneda'];
    const rows = state.transactions.map((transaction) => [
      transaction.dateLabel,
      transaction.description,
      transaction.movement.kind,
      transaction.movement.direction,
      transaction.amount.amount,
      transaction.amount.currency,
    ]);
    const csv = [columns, ...rows]
      .map((row) => row.map(escapeCsv).join(','))
      .join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `verzalo-movimientos-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

function escapeCsv(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}
