import { InjectionToken } from '@angular/core';
import { TransactionDto, TransactionFilter } from './transaction.dto';

export interface TransactionsRepository {
  getRecentTransactions(limit?: number): Promise<TransactionDto[]>;
  getTransactions(filter: TransactionFilter): Promise<TransactionDto[]>;
}

export const TRANSACTIONS_REPOSITORY = new InjectionToken<TransactionsRepository>(
  'TRANSACTIONS_REPOSITORY',
);
