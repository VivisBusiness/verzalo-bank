import { mapAccountsDashboardDto } from './account.mapper';

describe('mapAccountsDashboardDto', () => {
  it('maps DTO money values to models without converting cents to float', () => {
    const model = mapAccountsDashboardDto({
      summary: {
        totalBalanceMinorUnits: 1245075,
        currency: 'USD',
        changePercentage: 25,
        changeDirection: 'up',
      },
      accounts: [
        {
          id: 'checking-4587',
          name: 'Cuenta Corriente',
          maskedNumber: '**** 4587',
          kind: 'checking',
          balanceMinorUnits: 725030,
          currency: 'USD',
        },
      ],
    });

    expect(model.summary.totalBalance).toEqual({
      minorUnits: 1245075,
      currency: 'USD',
    });
    expect(model.accounts[0].balance.minorUnits).toBe(725030);
  });
});
