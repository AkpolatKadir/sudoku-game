import { isBetween } from '../utils';

describe('isBetween()', () => {
  test('defaults to inclusive', () => {
    expect(isBetween(5, 1, 9)).toBe(true);
    expect(isBetween(1, 1, 9)).toBe(true);
    expect(isBetween(9, 1, 9)).toBe(true);
  });

  test('exclusive comparison', () => {
    expect(isBetween(1, 1, 9, false)).toBe(false);
    expect(isBetween(5, 1, 9, false)).toBe(true);
    expect(isBetween(9, 1, 9, false)).toBe(false);
  });

  test('works with reversed bounds', () => {
    expect(isBetween(5, 9, 1)).toBe(true);
    expect(isBetween(1, 9, 1)).toBe(true);
  });

  test('returns false for non-finite numbers', () => {
    expect(isBetween(NaN, 1, 9)).toBe(false);
    expect(isBetween(5, NaN, 9)).toBe(false);
  });
});
