import { Injectable } from '@angular/core';
import { AccountsDashboardDto } from './account.dto';
import { AccountsRepository } from './accounts.repository';

@Injectable()
export class MockAccountsRepository implements AccountsRepository {
  async getAccountsDashboard(): Promise<AccountsDashboardDto> {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return {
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
        {
          id: 'savings-1234',
          name: 'Cuenta de Ahorros',
          maskedNumber: '**** 1234',
          kind: 'savings',
          balanceMinorUnits: 520045,
          currency: 'USD',
        },
      ],
    };
  }
}
