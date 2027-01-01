import { Money } from '../../../shared/utils/money';

export type SummaryPeriod = '7d' | '30d' | '90d';

export interface BalancePointModel {
  label: string;
  balance: Money;
}

export interface FinancialSummaryModel {
  period: SummaryPeriod;
  income: Money;
  expenses: Money;
  netBalance: Money;
  points: readonly BalancePointModel[];
}
