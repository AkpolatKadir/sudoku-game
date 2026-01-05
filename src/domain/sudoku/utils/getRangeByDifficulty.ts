import type { Difficulty } from '../types';

/**
 * Determines and returns the range of visible cells based on difficulty.
 * @param difficulty Difficulty level
 * @returns [minVisible, maxVisible]
 */
function getRangeByDifficulty(difficulty: Difficulty): [number, number] {
  switch (difficulty) {
    case 'intermediate':
      return [32, 36];
    case 'hard':
      return [28, 32];
    case 'expert':
      return [24, 28];
    case 'beginner':
    default:
      return [36, 40];
  }
}

export { getRangeByDifficulty };
