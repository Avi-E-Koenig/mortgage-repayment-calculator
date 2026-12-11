import { describe, expect, it } from 'vitest';
import { formatPounds, groupThousands } from './format';

describe('formatPounds', () => {
  it('formats as pounds with pence', () => {
    expect(formatPounds(1797.7384)).toBe('£1,797.74');
    expect(formatPounds(539322.94)).toBe('£539,322.94');
  });
});

describe('groupThousands', () => {
  it('groups the thousands of a typed amount', () => {
    expect(groupThousands('300000')).toBe('300,000');
    expect(groupThousands('1,2345.5')).toBe('12,345.5');
  });

  it('leaves empty and non-numeric input for validation', () => {
    expect(groupThousands('')).toBe('');
    expect(groupThousands('12abc')).toBe('12abc');
  });
});
