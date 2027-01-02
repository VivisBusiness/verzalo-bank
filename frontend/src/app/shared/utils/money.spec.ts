import { formatMoney, moneyToMinorUnits } from './money';

describe('formatMoney', () => {
  it('formats decimal string amounts without floating-point arithmetic', () => {
    expect(formatMoney({ amount: '12450.75', currency: 'USD' })).toBe('$ 12,450.75');
  });

  it('formats negative amounts with the sign first', () => {
    expect(formatMoney({ amount: '-250.00', currency: 'USD' })).toBe('-$ 250.00');
  });

  it('converts money to minor units using exact integer arithmetic', () => {
    expect(moneyToMinorUnits('10000000.01')).toBe(1000000001n);
  });

  it('rejects invalid monetary strings rather than rounding them', () => {
    expect(() => formatMoney({ amount: '1.234', currency: 'USD' })).toThrow(RangeError);
  });
});
