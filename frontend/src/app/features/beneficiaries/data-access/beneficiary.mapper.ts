import { BeneficiaryDto } from './beneficiary.dto';
import { BeneficiaryModel } from '../models/beneficiary.model';

export function mapBeneficiaryDto(dto: BeneficiaryDto): BeneficiaryModel {
  return {
    id: dto.id,
    name: dto.name,
    bankName: dto.bankName,
    accountAlias: dto.accountAlias,
    initials: dto.initials,
  };
}
