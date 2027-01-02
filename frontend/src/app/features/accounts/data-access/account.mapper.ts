import { AccountsSummaryModel, AccountModel } from '../models/account.model';
import { AccountsDashboardDto, AccountsSummaryDto, AccountDto } from './account.dto';

export function mapAccountDto(dto: AccountDto): AccountModel {
  return {
    id: dto.id,
    name: dto.name,
    maskedNumber: dto.maskedNumber,
    kind: dto.kind,
    balance: { ...dto.balance },
  };
}

export function mapAccountsSummaryDto(dto: AccountsSummaryDto): AccountsSummaryModel {
  return {
    totalBalance: { ...dto.totalBalance },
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
