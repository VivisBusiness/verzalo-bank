import { Money } from '../../../shared/utils/money';

export type AccountKind = 'checking' | 'savings';

export interface AccountModel {
  id: string;
  name: string;
  maskedNumber: string;
  kind: AccountKind;
  balance: Money;
}

export interface AccountsSummaryModel {
  totalBalance: Money;
  changePercentage: number;
  changeDirection: 'up' | 'down';
}
