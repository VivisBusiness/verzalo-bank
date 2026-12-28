import { FinancialSummaryModel } from '../models/financial-summary.model';
import { FinancialSummaryDto } from './financial-summary.dto';

export function mapFinancialSummaryDto(dto: FinancialSummaryDto): FinancialSummaryModel {
  return {
    period: dto.period,
    income: { minorUnits: dto.incomeMinorUnits, currency: dto.currency },
    expenses: { minorUnits: dto.expensesMinorUnits, currency: dto.currency },
    netBalance: { minorUnits: dto.netBalanceMinorUnits, currency: dto.currency },
    points: dto.points.map((point) => ({
      label: point.label,
      balance: { minorUnits: point.balanceMinorUnits, currency: point.currency },
    })),
  };
}
