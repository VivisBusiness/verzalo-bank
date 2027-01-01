import { TransactionKind, TransactionModel } from '../models/transaction.model';
import { TransactionDto, TransactionKindDto } from './transaction.dto';

export function mapTransactionKind(kind: TransactionKindDto): TransactionKind {
  switch (kind) {
    case 'income':
      return { kind, direction: 'credit' };
    case 'expense':
      return { kind, direction: 'debit' };
    case 'transfer':
      return { kind, direction: 'debit' };
    case 'deposit':
      return { kind, direction: 'credit' };
    case 'payment':
      return { kind, direction: 'debit' };
  }
}

export function mapTransactionDto(dto: TransactionDto): TransactionModel {
  const movement = mapTransactionKind(dto.kind);
  return {
    id: dto.id,
    description: dto.description,
    dateLabel: dto.dateLabel,
    movement,
    amount: {
      minorUnits:
        movement.direction === 'credit'
          ? Math.abs(dto.amountMinorUnits)
          : -Math.abs(dto.amountMinorUnits),
      currency: dto.currency,
    },
  };
}
