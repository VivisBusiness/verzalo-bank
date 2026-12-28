import { inject, Injectable, signal } from '@angular/core';
import { TransactionModel } from '../models/transaction.model';
import { mapTransactionDto } from './transaction.mapper';
import { TRANSACTIONS_REPOSITORY } from './transactions.repository';

export type TransactionsState =
  | { status: 'loading'; transactions: readonly TransactionModel[] }
  | { status: 'success'; transactions: readonly TransactionModel[] }
  | { status: 'empty'; transactions: readonly TransactionModel[] }
  | { status: 'error'; transactions: readonly TransactionModel[]; message: string };

@Injectable({ providedIn: 'root' })
export class TransactionsStore {
  private readonly repository = inject(TRANSACTIONS_REPOSITORY);
  readonly state = signal<TransactionsState>({
    status: 'loading',
    transactions: [],
  });

  async load(): Promise<void> {
    this.state.set({ status: 'loading', transactions: [] });
    try {
      const dto = await this.repository.getRecentTransactions();
      const transactions = dto.map(mapTransactionDto);
      if (transactions.length === 0) {
        this.state.set({ status: 'empty', transactions: [] });
        return;
      }
      this.state.set({ status: 'success', transactions });
    } catch {
      this.state.set({
        status: 'error',
        transactions: [],
        message: 'No pudimos cargar tus movimientos.',
      });
    }
  }
}
