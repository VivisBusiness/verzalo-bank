export interface AccountDto {
  id: string;
  name: string;
  maskedNumber: string;
  kind: 'checking' | 'savings';
  balanceMinorUnits: number;
  currency: 'USD';
}

export interface AccountsSummaryDto {
  totalBalanceMinorUnits: number;
  currency: 'USD';
  changePercentage: number;
  changeDirection: 'up' | 'down';
}

export interface AccountsDashboardDto {
  summary: AccountsSummaryDto;
  accounts: AccountDto[];
}
