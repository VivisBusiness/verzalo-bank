import { AccountsSummaryModel, AccountModel } from '../models/account.model';
import { AccountsDashboardDto, AccountsSummaryDto, AccountDto } from './account.dto';

export function mapAccountDto(dto: AccountDto): AccountModel {
  return {
    id: dto.id,
    name: dto.name,
    maskedNumber: dto.maskedNumber,
    kind: dto.kind,
    balance: {
      minorUnits: dto.balanceMinorUnits,
      currency: dto.currency,
    },
  };
}

export function mapAccountsSummaryDto(dto: AccountsSummaryDto): AccountsSummaryModel {
  return {
    totalBalance: {
      minorUnits: dto.totalBalanceMinorUnits,
      currency: dto.currency,
    },
    changePercentage: dto.changePercentage,
    changeDirection: dto.changeDirection,
  };
}

export function mapAccountsDashboardDto(dto: AccountsDashboardDto): {
  summary: AccountsSummaryModel;
  accounts: AccountModel[];
} {
  return {
    summary: mapAccountsSummaryDto(dto.summary),
    accounts: dto.accounts.map(mapAccountDto),
  };
}
