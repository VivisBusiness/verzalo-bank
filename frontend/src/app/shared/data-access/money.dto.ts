import { CurrencyCode } from '../utils/money';

export interface MoneyDto {
  amount: string;
  currency: CurrencyCode;
}
