import { Injectable } from '@angular/core';
import { SummaryPeriod } from '../models/financial-summary.model';
import { FinancialSummaryDto } from './financial-summary.dto';
import { FinancialSummaryRepository } from './financial-summary.repository';

@Injectable()
export class MockFinancialSummaryRepository implements FinancialSummaryRepository {
  async getSummary(period: SummaryPeriod): Promise<FinancialSummaryDto> {
    await new Promise((resolve) => setTimeout(resolve, 160));
    const multiplierBasisPoints = period === '7d' ? 60 : period === '90d' ? 125 : 100;
    const scaleMinorUnits = (value: number): number =>
      Math.floor((value * multiplierBasisPoints + 50) / 100);
    const values = [
      690000, 680000, 810000, 710000, 760000, 700000, 880000, 820000, 970000, 930000, 1030000,
      980000, 1110000, 1080000, 1245075,
    ];
    return {
      period,
      incomeMinorUnits: scaleMinorUnits(875000),
      expensesMinorUnits: scaleMinorUnits(532000),
      netBalanceMinorUnits: scaleMinorUnits(343000),
      currency: 'USD',
      points: values.map((value, index) => ({
        label: [
          '1 Nov',
          '3 Nov',
          '5 Nov',
          '8 Nov',
          '10 Nov',
          '12 Nov',
          '15 Nov',
          '17 Nov',
          '19 Nov',
          '22 Nov',
          '24 Nov',
          '26 Nov',
          '28 Nov',
          '29 Nov',
          '30 Nov',
        ][index],
        balanceMinorUnits: scaleMinorUnits(value),
        currency: 'USD',
      })),
    };
  }
}
