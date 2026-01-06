import type { Difficulty } from './types';

/**
 * Default difficulty level for new Sudoku games.
 */
const DEFAULT_DIFFICULTY: Difficulty = 'beginner';

/**
 * Sudoku domain constants
 */
const BOARD_SIZE = 9;
const BOARD_AREA = BOARD_SIZE * BOARD_SIZE;
const SUBGRID_SIZE = 3;
const EMPTY_CELL = 0;
const MIN_CELL_VALUE = 1;
const MAX_CELL_VALUE = 9;

/** Score awarded for a correct move */
const SCORE_REWARD = 5;
/** Points deducted for an invalid move */
const SCORE_PENALTY = 1;
/** Base time bonus value for final the score calculation */
const TIME_BONUS_BASE = 500;
/** Initial penalty for the first hint */
const HINT_PENALTY_BASE = 3;
/** Progressive increment for each subsequent hint */
const HINT_PENALTY_INCREMENT = 1;

export {
  DEFAULT_DIFFICULTY,
  BOARD_SIZE,
  BOARD_AREA,
  SUBGRID_SIZE,
  EMPTY_CELL,
  MIN_CELL_VALUE,
  MAX_CELL_VALUE,
  SCORE_REWARD,
  SCORE_PENALTY,
  TIME_BONUS_BASE,
  HINT_PENALTY_BASE,
  HINT_PENALTY_INCREMENT,
};
