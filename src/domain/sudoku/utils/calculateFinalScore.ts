import { TIME_BONUS_BASE } from '../constants';

/**
 * Calculates the final game score based on the formula.
 * Formula: currentScore + (TIME_BONUS_BASE - elapsedSeconds)
 */
function calculateFinalScore(
  currentScore: number,
  elapsedSeconds: number,
  timeBonusBase: number = TIME_BONUS_BASE,
): number {
  const timeBonus = Math.max(0, timeBonusBase - elapsedSeconds);

  return currentScore + timeBonus;
}

export { calculateFinalScore };
