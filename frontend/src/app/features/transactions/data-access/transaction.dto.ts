export type TransactionKindDto = 'income' | 'expense' | 'transfer' | 'deposit' | 'payment';

export interface TransactionDto {
  id: string;
  description: string;
  dateLabel: string;
  kind: TransactionKindDto;
  amountMinorUnits: number;
  currency: 'USD';
}
