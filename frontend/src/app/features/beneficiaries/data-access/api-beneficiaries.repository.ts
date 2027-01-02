import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { BeneficiaryDto, BeneficiaryRequest } from './beneficiary.dto';
import { BeneficiariesRepository } from './beneficiaries.repository';

@Injectable()
export class ApiBeneficiariesRepository implements BeneficiariesRepository {
  private readonly http = inject(HttpClient);

  list(): Promise<BeneficiaryDto[]> {
    return firstValueFrom(this.http.get<BeneficiaryDto[]>('/api/beneficiaries'));
  }

  create(request: BeneficiaryRequest): Promise<BeneficiaryDto> {
    return firstValueFrom(this.http.post<BeneficiaryDto>('/api/beneficiaries', request));
  }

  update(id: string, request: BeneficiaryRequest): Promise<BeneficiaryDto> {
    return firstValueFrom(
      this.http.put<BeneficiaryDto>(`/api/beneficiaries/${encodeURIComponent(id)}`, request),
    );
  }

  delete(id: string): Promise<void> {
    return firstValueFrom(
      this.http.delete<void>(`/api/beneficiaries/${encodeURIComponent(id)}`),
    );
  }
}
