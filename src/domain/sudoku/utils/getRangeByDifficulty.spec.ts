import { describe, it, expect } from 'vitest';
import { getRangeByDifficulty } from './getRangeByDifficulty';
import type { Difficulty } from '../types';

describe('getRangeByDifficulty()', () => {
  it('should return [36, 40] for beginner difficulty', () => {
    const result = getRangeByDifficulty('beginner');
    expect(result).toEqual([36, 40]);
  });

  it('should return [32, 36] for intermediate difficulty', () => {
    const result = getRangeByDifficulty('intermediate');
    expect(result).toEqual([32, 36]);
  });

  it('should return [28, 32] for hard difficulty', () => {
    const result = getRangeByDifficulty('hard');
    expect(result).toEqual([28, 32]);
  });

  it('should return [24, 28] for expert difficulty', () => {
    const result = getRangeByDifficulty('expert');
    expect(result).toEqual([24, 28]);
  });

  it('should return [36, 40] as default for unknown difficulty', () => {
    const result = getRangeByDifficulty('unknown' as Difficulty);
    expect(result).toEqual([36, 40]);
  });

  it('should return ranges where min is less than max', () => {
    const difficulties: Difficulty[] = ['beginner', 'intermediate', 'hard', 'expert'];

    difficulties.forEach((difficulty) => {
      const [min, max] = getRangeByDifficulty(difficulty);
      expect(min).toBeLessThan(max);
    });
  });
});
