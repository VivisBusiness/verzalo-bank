export type CurrencyCode = 'USD';

export interface Money {
  amount: string;
  currency: CurrencyCode;
}

export function formatMoney(money: Money): string {
  const parsed = parseAmount(money.amount);
  const integer = parsed.integer.replace(/^0+(?=\d)/, '');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const sign = parsed.negative ? '-' : '';
  const prefix = money.currency === 'USD' ? '$ ' : '';
  return `${sign}${prefix}${grouped}.${parsed.fraction.padEnd(2, '0')}`;
}

export function moneyToMinorUnits(amount: string): bigint {
  const parsed = parseAmount(amount);
  const cents = BigInt(parsed.integer) * 100n + BigInt(parsed.fraction.padEnd(2, '0'));
  return parsed.negative ? -cents : cents;
}

function parseAmount(amount: string): {
  negative: boolean;
  integer: string;
  fraction: string;
} {
  const match = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(amount);
  if (!match) {
    throw new RangeError('Money amount must be a decimal string with at most two fractional digits.');
  }
  return {
    negative: match[1] === '-',
    integer: match[2],
    fraction: match[3] ?? '',
  };
}
