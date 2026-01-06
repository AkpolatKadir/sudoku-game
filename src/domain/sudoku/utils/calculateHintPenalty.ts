import { HINT_PENALTY_BASE, HINT_PENALTY_INCREMENT } from '../constants';

/**
 * Calculates the penalty for using a hint based on how many hints have been used.
 * First hint: -3 points, second: -4 points, third: -5 points, etc.
 * Formula: HINT_PENALTY_BASE + (hintsUsed * HINT_PENALTY_INCREMENT)
 *
 * @param hintsUsed - The number of hints already used
 * @returns The penalty amount for the next hint
 */
function calculateHintPenalty(hintsUsed: number): number {
  return HINT_PENALTY_BASE + hintsUsed * HINT_PENALTY_INCREMENT;
}

export { calculateHintPenalty };
