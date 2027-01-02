import { mapAccountsDashboardDto } from './account.mapper';

describe('mapAccountsDashboardDto', () => {
  it('maps exact decimal money strings without converting them to floating point', () => {
    const model = mapAccountsDashboardDto({
      summary: {
        totalBalance: { amount: '12450.75', currency: 'USD' },
        changePercentage: 25,
        changeDirection: 'up',
      },
      accounts: [
        {
          id: 'checking-4587',
          name: 'Cuenta Corriente',
          maskedNumber: '**** 4587',
          kind: 'checking',
          balance: { amount: '7250.30', currency: 'USD' },
        },
      ],
    });

    expect(model.summary.totalBalance).toEqual({
      amount: '12450.75',
      currency: 'USD',
    });
    expect(model.accounts[0].balance.amount).toBe('7250.30');
  });
});
