import { MoneyDto } from '../../../shared/data-access/money.dto';

export interface AccountDto {
  id: string;
  name: string;
  maskedNumber: string;
  kind: 'checking' | 'savings';
  balance: MoneyDto;
}

export interface AccountsSummaryDto {
  totalBalance: MoneyDto;
  changePercentage: number;
  changeDirection: 'up' | 'down';
}

export interface AccountsDashboardDto {
  summary: AccountsSummaryDto;
  accounts: AccountDto[];
}
