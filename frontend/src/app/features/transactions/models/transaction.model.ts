import { Money } from '../../../shared/utils/money';

export type TransactionKind =
  | { kind: 'income'; direction: 'credit' }
  | { kind: 'expense'; direction: 'debit' }
  | { kind: 'transfer'; direction: 'debit' }
  | { kind: 'deposit'; direction: 'credit' }
  | { kind: 'payment'; direction: 'debit' };

export interface TransactionModel {
  id: string;
  description: string;
  dateLabel: string;
  amount: Money;
  movement: TransactionKind;
}
