import { formatMoney } from './money';

describe('formatMoney', () => {
  it('formats cents without floating-point arithmetic', () => {
    expect(formatMoney({ minorUnits: 1245075, currency: 'USD' })).toBe('$ 12,450.75');
  });

  it('formats negative amounts with the sign first', () => {
    expect(formatMoney({ minorUnits: -25000, currency: 'USD' })).toBe('-$ 250.00');
  });
});
