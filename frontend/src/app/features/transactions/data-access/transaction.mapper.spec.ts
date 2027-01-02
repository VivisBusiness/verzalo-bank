import { mapTransactionDto } from './transaction.mapper';

describe('mapTransactionDto', () => {
  it('maps a debit transaction to a negative decimal amount', () => {
    const model = mapTransactionDto({
      id: 'tx-1',
      description: 'Transferencia',
      occurredAt: '2026-11-24T09:15:00Z',
      kind: 'transfer',
      direction: 'debit',
      amount: { amount: '250.00', currency: 'USD' },
    });

    expect(model.movement).toEqual({ kind: 'transfer', direction: 'debit' });
    expect(model.amount.amount).toBe('-250.00');
    expect(model.dateLabel).toContain('24 nov');
  });

  it('maps a credit transaction to a positive decimal amount', () => {
    const model = mapTransactionDto({
      id: 'tx-2',
      description: 'Depósito',
      occurredAt: '2026-11-23T09:15:00Z',
      kind: 'deposit',
      direction: 'credit',
      amount: { amount: '1200.00', currency: 'USD' },
    });

    expect(model.movement).toEqual({ kind: 'deposit', direction: 'credit' });
    expect(model.amount.amount).toBe('1200.00');
  });
});
