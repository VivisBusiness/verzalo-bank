import { mapFinancialSummaryDto } from './financial-summary.mapper';

describe('mapFinancialSummaryDto', () => {
  it('maps all totals and chart values as integer minor units', () => {
    const model = mapFinancialSummaryDto({
      period: '30d',
      incomeMinorUnits: 875000,
      expensesMinorUnits: 532000,
      netBalanceMinorUnits: 343000,
      currency: 'USD',
      points: [
        { label: '1 Nov', balanceMinorUnits: 690000, currency: 'USD' },
        { label: '30 Nov', balanceMinorUnits: 1245075, currency: 'USD' },
      ],
    });

    expect(model.income.minorUnits).toBe(875000);
    expect(model.expenses.minorUnits).toBe(532000);
    expect(model.netBalance.minorUnits).toBe(343000);
    expect(model.points[1].balance.minorUnits).toBe(1245075);
  });
});
