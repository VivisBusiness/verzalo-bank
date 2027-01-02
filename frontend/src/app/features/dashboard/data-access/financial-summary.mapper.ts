import { FinancialSummaryModel } from '../models/financial-summary.model';
import { formatDateLabel } from '../../../shared/utils/dates';
import { FinancialSummaryDto } from './financial-summary.dto';

export function mapFinancialSummaryDto(dto: FinancialSummaryDto): FinancialSummaryModel {
  return {
    period: dto.period,
    income: { ...dto.income },
    expenses: { ...dto.expenses },
    netBalance: { ...dto.netBalance },
    points: dto.points.map((point) => ({
      label: formatDateLabel(point.date),
      balance: { ...point.balance },
    })),
  };
}
