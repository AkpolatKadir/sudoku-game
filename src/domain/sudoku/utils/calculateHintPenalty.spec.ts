import { describe, it, expect } from 'vitest';
import { calculateHintPenalty } from './calculateHintPenalty';

describe('calculateHintPenalty', () => {
  it('should return 3 for first hint (0 hints used)', () => {
    expect(calculateHintPenalty(0)).toBe(3);
  });

  it('should return 4 for second hint (1 hint used)', () => {
    expect(calculateHintPenalty(1)).toBe(4);
  });

  it('should return 5 for third hint (2 hints used)', () => {
    expect(calculateHintPenalty(2)).toBe(5);
  });

  it('should return 6 for fourth hint (3 hints used)', () => {
    expect(calculateHintPenalty(3)).toBe(6);
  });

  it('should return 10 for eighth hint (7 hints used)', () => {
    expect(calculateHintPenalty(7)).toBe(10);
  });

  it('should handle edge case of 0 hints used', () => {
    expect(calculateHintPenalty(0)).toBe(3);
  });

  it('should progressively increase penalty', () => {
    const penalties = [0, 1, 2, 3, 4, 5].map(calculateHintPenalty);
    expect(penalties).toEqual([3, 4, 5, 6, 7, 8]);
  });
});
