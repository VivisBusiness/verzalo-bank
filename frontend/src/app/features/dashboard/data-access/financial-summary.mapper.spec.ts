import { mapFinancialSummaryDto } from './financial-summary.mapper';

describe('mapFinancialSummaryDto', () => {
  it('maps exact API money strings and formats date labels', () => {
    const model = mapFinancialSummaryDto({
      period: '30d',
      income: { amount: '8750.00', currency: 'USD' },
      expenses: { amount: '5320.00', currency: 'USD' },
      netBalance: { amount: '3430.00', currency: 'USD' },
      points: [
        { date: '2026-11-01T00:00:00Z', balance: { amount: '6900.00', currency: 'USD' } },
        { date: '2026-11-30T00:00:00Z', balance: { amount: '12450.75', currency: 'USD' } },
      ],
    });

    expect(model.income.amount).toBe('8750.00');
    expect(model.expenses.amount).toBe('5320.00');
    expect(model.netBalance.amount).toBe('3430.00');
    expect(model.points[1].balance.amount).toBe('12450.75');
    expect(model.points[1].label).toContain('30 nov');
  });
});
