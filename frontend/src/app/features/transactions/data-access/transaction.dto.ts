import { MoneyDto } from '../../../shared/data-access/money.dto';

export type TransactionDto =
  | {
      kind: 'deposit';
      direction: 'credit';
      id: string;
      description: string;
      occurredAt: string;
      amount: MoneyDto;
    }
  | {
      kind: 'transfer' | 'payment' | 'topup';
      direction: 'debit';
      id: string;
      description: string;
      occurredAt: string;
      amount: MoneyDto;
    };

export interface TransactionFilter {
  query: string;
  kind: '' | 'transfer' | 'payment' | 'topup' | 'deposit';
  from: string;
  to: string;
}
