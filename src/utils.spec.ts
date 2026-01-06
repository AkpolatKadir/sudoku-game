import { describe, expect, it } from 'vitest';
import { isBetween } from './utils';

describe('isBetween()', () => {
  it('should default to inclusive', () => {
    expect(isBetween(5, 1, 9)).toBe(true);
    expect(isBetween(1, 1, 9)).toBe(true);
    expect(isBetween(9, 1, 9)).toBe(true);
  });

  it('should use exclusive comparison when specified', () => {
    expect(isBetween(1, 1, 9, false)).toBe(false);
    expect(isBetween(5, 1, 9, false)).toBe(true);
    expect(isBetween(9, 1, 9, false)).toBe(false);
  });

  it('should work with reversed bounds', () => {
    expect(isBetween(5, 9, 1)).toBe(true);
    expect(isBetween(1, 9, 1)).toBe(true);
  });

  it('should return false for non-finite numbers', () => {
    expect(isBetween(NaN, 1, 9)).toBe(false);
    expect(isBetween(5, NaN, 9)).toBe(false);
  });
});
