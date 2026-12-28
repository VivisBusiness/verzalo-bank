import { mapTransactionDto } from './transaction.mapper';

describe('mapTransactionDto', () => {
  it('maps a debit transaction to a negative minor-unit amount', () => {
    const model = mapTransactionDto({
      id: 'tx-1',
      description: 'Transferencia',
      dateLabel: '24 Nov',
      kind: 'transfer',
      amountMinorUnits: 25000,
      currency: 'USD',
    });

    expect(model.movement).toEqual({ kind: 'transfer', direction: 'debit' });
    expect(model.amount.minorUnits).toBe(-25000);
  });

  it('maps a credit transaction to a positive minor-unit amount', () => {
    const model = mapTransactionDto({
      id: 'tx-2',
      description: 'Depósito',
      dateLabel: '23 Nov',
      kind: 'deposit',
      amountMinorUnits: 120000,
      currency: 'USD',
    });

    expect(model.movement).toEqual({ kind: 'deposit', direction: 'credit' });
    expect(model.amount.minorUnits).toBe(120000);
  });
});
