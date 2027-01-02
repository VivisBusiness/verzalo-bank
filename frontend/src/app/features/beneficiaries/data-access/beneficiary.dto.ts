export interface BeneficiaryDto {
  id: string;
  name: string;
  bankName: string;
  accountAlias: string;
  initials: string;
}

export interface BeneficiaryRequest {
  name: string;
  bankName: string;
  accountAlias: string;
}
