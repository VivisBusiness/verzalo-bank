import { InjectionToken } from '@angular/core';
import { BeneficiaryDto, BeneficiaryRequest } from './beneficiary.dto';

export interface BeneficiariesRepository {
  list(): Promise<BeneficiaryDto[]>;
  create(request: BeneficiaryRequest): Promise<BeneficiaryDto>;
  update(id: string, request: BeneficiaryRequest): Promise<BeneficiaryDto>;
  delete(id: string): Promise<void>;
}

export const BENEFICIARIES_REPOSITORY = new InjectionToken<BeneficiariesRepository>(
  'BENEFICIARIES_REPOSITORY',
);
