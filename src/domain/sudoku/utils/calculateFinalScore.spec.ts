import { describe, it, expect } from 'vitest';
import { calculateFinalScore } from './calculateFinalScore';

describe('calculateFinalScore()', () => {
  it('should calculate final score with positive time bonus', () => {
    const result = calculateFinalScore(100, 120, 500);
    expect(result).toBe(100 + (500 - 120));
  });

  it('should handle zero elapsed seconds', () => {
    const result = calculateFinalScore(50, 0, 500);
    expect(result).toBe(50 + 500);
  });

  it('should handle zero score', () => {
    const result = calculateFinalScore(0, 250, 500);
    expect(result).toBe(250);
  });

  it('should return zero time bonus when elapsed time equals time bonus base', () => {
    const result = calculateFinalScore(100, 500, 500);
    expect(result).toBe(100);
  });

  it('should not allow negative time bonus when elapsed time exceeds time bonus base', () => {
    const result = calculateFinalScore(100, 600, 500);
    expect(result).toBe(100);
  });

  it('should support custom timeBonusBase parameter', () => {
    const result = calculateFinalScore(100, 80, 200);
    expect(result).toBe(100 + (200 - 80));
  });

  it('should use TIME_BONUS_BASE constant by default', () => {
    const result = calculateFinalScore(100, 120);
    expect(result).toBe(100 + (500 - 120));
  });
});
