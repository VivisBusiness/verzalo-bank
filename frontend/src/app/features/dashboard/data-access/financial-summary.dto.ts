import { SummaryPeriod } from '../models/financial-summary.model';

export interface BalancePointDto {
  label: string;
  balanceMinorUnits: number;
  currency: 'USD';
}

export interface FinancialSummaryDto {
  period: SummaryPeriod;
  incomeMinorUnits: number;
  expensesMinorUnits: number;
  netBalanceMinorUnits: number;
  currency: 'USD';
  points: BalancePointDto[];
}
