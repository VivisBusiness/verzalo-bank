import { InjectionToken } from '@angular/core';
import { TransactionDto } from './transaction.dto';

export interface TransactionsRepository {
  getRecentTransactions(): Promise<TransactionDto[]>;
}

export const TRANSACTIONS_REPOSITORY = new InjectionToken<TransactionsRepository>(
  'TRANSACTIONS_REPOSITORY',
);
