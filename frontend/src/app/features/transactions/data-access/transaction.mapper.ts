import { TransactionKind, TransactionModel } from '../models/transaction.model';
import { formatDateTime } from '../../../shared/utils/dates';
import { TransactionDto } from './transaction.dto';

export function mapTransactionKind(dto: TransactionDto): TransactionKind {
  switch (dto.kind) {
    case 'transfer':
      return { kind: dto.kind, direction: dto.direction };
    case 'deposit':
      return { kind: dto.kind, direction: dto.direction };
    case 'payment':
      return { kind: dto.kind, direction: dto.direction };
    case 'topup':
      return { kind: dto.kind, direction: dto.direction };
  }
}

export function mapTransactionDto(dto: TransactionDto): TransactionModel {
  const movement = mapTransactionKind(dto);
  const amount = dto.amount.amount.replace(/^-/, '');
  return {
    id: dto.id,
    description: dto.description,
    dateLabel: formatDateTime(dto.occurredAt),
    movement,
    amount: {
      amount: movement.direction === 'credit' ? amount : `-${amount}`,
      currency: dto.amount.currency,
    },
  };
}
