import { describe, it, expect } from 'vitest';
import { generatePuzzle } from '../generatePuzzle';
import { solvePuzzle } from '../solvePuzzle';
import type { Difficulty, Puzzle } from '../types';
import { getRangeByDifficulty } from '../utils';
import { BOARD_SIZE } from '../constants';

// Count the number of filled (visible) cells in a puzzle
function countFilledCells(puzzle: Puzzle): number {
  let count = 0;
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (puzzle.grid[r]![c]!.value !== null) {
        count++;
      }
    }
  }
  return count;
}

// Count the number of locked cells in a puzzle
function countLockedCells(puzzle: Puzzle): number {
  let count = 0;
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (puzzle.grid[r]![c]!.locked) {
        count++;
      }
    }
  }
  return count;
}

// Verify that all filled cells are locked and all empty cells are unlocked
function hasCorrectLockState(puzzle: Puzzle): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const cell = puzzle.grid[r]![c]!;
      if (cell.value !== null && !cell.locked) return false;
      if (cell.value === null && cell.locked) return false;
    }
  }
  return true;
}

// Verify that no cells are marked as wrong initially
function hasNoWrongCells(puzzle: Puzzle): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (puzzle.grid[r]![c]!.isWrong) return false;
    }
  }
  return true;
}

// Check if puzzle is solvable (no conflicts in initial state)
function isValidPuzzleState(puzzle: Puzzle): boolean {
  // Check rows
  for (let r = 0; r < BOARD_SIZE; r++) {
    const values = puzzle.grid[r]!.map((cell) => cell.value).filter((v) => v !== null) as number[];
    if (new Set(values).size !== values.length) return false;
  }

  // Check columns
  for (let c = 0; c < BOARD_SIZE; c++) {
    const values = puzzle.grid.map((row) => row[c]!.value).filter((v) => v !== null) as number[];
    if (new Set(values).size !== values.length) return false;
  }

  // Check 3x3 subgrids
  for (let boxRow = 0; boxRow < BOARD_SIZE; boxRow += 3) {
    for (let boxCol = 0; boxCol < BOARD_SIZE; boxCol += 3) {
      const values: number[] = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const value = puzzle.grid[boxRow + r]![boxCol + c]!.value;
          if (value !== null) values.push(value);
        }
      }
      if (new Set(values).size !== values.length) return false;
    }
  }

  return true;
}

// Check if two puzzles are different
function arePuzzlesDifferent(puzzle1: Puzzle, puzzle2: Puzzle): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (puzzle1.grid[r]![c]!.value !== puzzle2.grid[r]![c]!.value) {
        return true;
      }
    }
  }
  return false;
}

describe('generatePuzzle', () => {
  const difficulties: Difficulty[] = ['beginner', 'intermediate', 'hard', 'expert'];

  describe('Basic Generation', () => {
    it.each(difficulties)('should generate a valid puzzle for %s difficulty', (difficulty) => {
      const puzzle = generatePuzzle(difficulty);

      expect(puzzle.grid).toHaveLength(BOARD_SIZE);
      expect(puzzle.grid[0]).toHaveLength(BOARD_SIZE);
    });

    it.each(difficulties)(
      'should generate puzzle with correct number of filled cells for %s',
      (difficulty) => {
        const puzzle = generatePuzzle(difficulty);
        const filledCount = countFilledCells(puzzle);
        const [minVisible, maxVisible] = getRangeByDifficulty(difficulty);

        expect(filledCount).toBeGreaterThanOrEqual(minVisible);
        expect(filledCount).toBeLessThanOrEqual(maxVisible);
      },
    );

    it.each(difficulties)(
      'should generate puzzle where filled cells match locked cells for %s',
      (difficulty) => {
        const puzzle = generatePuzzle(difficulty);
        const filledCount = countFilledCells(puzzle);
        const lockedCount = countLockedCells(puzzle);

        expect(filledCount).toBe(lockedCount);
      },
    );
  });

  describe('Cell State Validation', () => {
    it('should have filled cells locked and empty cells unlocked', () => {
      const puzzle = generatePuzzle('intermediate');

      expect(hasCorrectLockState(puzzle)).toBe(true);
    });

    it('should have no cells marked as wrong initially', () => {
      const puzzle = generatePuzzle('intermediate');

      expect(hasNoWrongCells(puzzle)).toBe(true);
    });

    it('should generate all cell values in valid range (1-9) or null', () => {
      const puzzle = generatePuzzle('intermediate');

      for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
          const value = puzzle.grid[r]![c]!.value;
          if (value !== null) {
            expect(value).toBeGreaterThanOrEqual(1);
            expect(value).toBeLessThanOrEqual(9);
          }
        }
      }
    });
  });

  describe('Puzzle Validity', () => {
    it.each(difficulties)(
      'should generate puzzle with no conflicts in initial state for %s',
      (difficulty) => {
        const puzzle = generatePuzzle(difficulty);

        expect(isValidPuzzleState(puzzle)).toBe(true);
      },
    );

    it.each(difficulties)('should generate solvable puzzle for %s', (difficulty) => {
      const puzzle = generatePuzzle(difficulty);

      // If we can solve it, it returns a valid solution
      const solution = solvePuzzle(puzzle);

      // Check that solution is complete (no zeros)
      const hasNoZeros = solution.every((row) => row.every((val) => val !== 0));
      expect(hasNoZeros).toBe(true);

      // Verify locked values from puzzle appear in solution
      for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
          const cellValue = puzzle.grid[r]![c]!.value;
          if (cellValue !== null) {
            expect(solution[r]![c]).toBe(cellValue);
          }
        }
      }
    });
  });

  describe('Difficulty Ranges', () => {
    it('should generate easy puzzles with more clues than hard puzzles', () => {
      const easyPuzzle = generatePuzzle('beginner');
      const hardPuzzle = generatePuzzle('hard');

      const easyFilledCount = countFilledCells(easyPuzzle);
      const hardFilledCount = countFilledCells(hardPuzzle);

      // Easy should have more filled cells than hard on average
      // Note: Due to randomization, individual puzzles might overlap,
      // but the ranges are different
      const [easyMin] = getRangeByDifficulty('beginner');
      const [, hardMax] = getRangeByDifficulty('hard');

      expect(easyMin).toBeGreaterThan(hardMax);
      expect(easyFilledCount).toBeGreaterThan(hardFilledCount);
    });

    it('should respect intermediate difficulty constraints', () => {
      const puzzle = generatePuzzle('intermediate');
      const filledCount = countFilledCells(puzzle);
      const [minVisible, maxVisible] = getRangeByDifficulty('intermediate');

      expect(filledCount).toBeGreaterThanOrEqual(minVisible);
      expect(filledCount).toBeLessThanOrEqual(maxVisible);
    });
  });

  describe('Randomization', () => {
    it('should generate different puzzles on subsequent calls', () => {
      const puzzle1 = generatePuzzle('intermediate');
      const puzzle2 = generatePuzzle('intermediate');

      expect(arePuzzlesDifferent(puzzle1, puzzle2)).toBe(true);
    });

    it('should generate varied puzzles across multiple calls', () => {
      const puzzles = Array.from({ length: 5 }, () => generatePuzzle('intermediate'));

      // Check that not all puzzles are identical
      let foundDifference = false;
      for (let i = 0; i < puzzles.length - 1; i++) {
        if (arePuzzlesDifferent(puzzles[i]!, puzzles[i + 1]!)) {
          foundDifference = true;
          break;
        }
      }

      expect(foundDifference).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should never generate fewer than minimum clues for difficulty', () => {
      const difficulties: Difficulty[] = ['beginner', 'intermediate', 'hard'];

      difficulties.forEach((difficulty) => {
        const puzzle = generatePuzzle(difficulty);
        const filledCount = countFilledCells(puzzle);
        const [minVisible] = getRangeByDifficulty(difficulty);

        expect(filledCount).toBeGreaterThanOrEqual(minVisible);
      });
    });
  });
});
