export type CurrencyCode = 'USD';

export interface Money {
  minorUnits: number;
  currency: CurrencyCode;
}

export function formatMoney(money: Money): string {
  const absolute = Math.abs(money.minorUnits).toString();
  const padded = absolute.padStart(3, '0');
  const integer = padded.slice(0, -2).replace(/^0+(?=\d)/, '');
  const fraction = padded.slice(-2);
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const sign = money.minorUnits < 0 ? '-' : '';
  const prefix = money.currency === 'USD' ? '$ ' : '';
  return `${sign}${prefix}${grouped}.${fraction}`;
}
