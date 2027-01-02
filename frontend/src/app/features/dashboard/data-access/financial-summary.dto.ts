import { SummaryPeriod } from '../models/financial-summary.model';
import { MoneyDto } from '../../../shared/data-access/money.dto';

export interface BalancePointDto {
  date: string;
  balance: MoneyDto;
}

export interface FinancialSummaryDto {
  period: SummaryPeriod;
  income: MoneyDto;
  expenses: MoneyDto;
  netBalance: MoneyDto;
  points: BalancePointDto[];
}
