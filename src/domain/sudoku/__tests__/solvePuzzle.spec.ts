import { describe, it, expect } from 'vitest';
import { solvePuzzle } from '../solvePuzzle';
import type { Puzzle, Grid } from '../types';
import { range } from '@/utils';
import { BOARD_SIZE, SUBGRID_SIZE } from '../constants';

// Helper function to create an empty puzzle
function createEmptyPuzzle(): Puzzle {
  const grid: Grid = range(BOARD_SIZE).map(() =>
    range(BOARD_SIZE).map(() => ({ value: null, locked: false, error: false })),
  );

  return { grid };
}

// Helper function to create a puzzle with specific values
function createPartialPuzzle(values: { row: number; col: number; value: number }[]): Puzzle {
  const puzzle = createEmptyPuzzle();
  values.forEach(({ row, col, value }) => {
    puzzle.grid[row]![col] = { value, locked: true, error: false };
  });

  return puzzle;
}

// Validate that all rows contain digits 1-9 exactly once
function hasValidRows(board: number[][]): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    const row = board[r]!;
    const seen = new Set(row);
    if (seen.size !== BOARD_SIZE) return false;
    for (let i = 1; i <= BOARD_SIZE; i++) {
      if (!seen.has(i)) return false;
    }
  }

  return true;
}

// Validate that all columns contain digits 1-9 exactly once
function hasValidColumns(board: number[][]): boolean {
  for (let c = 0; c < BOARD_SIZE; c++) {
    const column = range(BOARD_SIZE).map((r) => board[r]![c]!);
    const seen = new Set(column);
    if (seen.size !== BOARD_SIZE) return false;
    for (let i = 1; i <= BOARD_SIZE; i++) {
      if (!seen.has(i)) return false;
    }
  }

  return true;
}

// Validate that all 3x3 subgrids contain digits 1-9 exactly once
function hasValidSubgrids(board: number[][]): boolean {
  for (let boxRow = 0; boxRow < BOARD_SIZE; boxRow += SUBGRID_SIZE) {
    for (let boxCol = 0; boxCol < BOARD_SIZE; boxCol += SUBGRID_SIZE) {
      const values: number[] = [];
      for (let r = 0; r < SUBGRID_SIZE; r++) {
        for (let c = 0; c < SUBGRID_SIZE; c++) {
          values.push(board[boxRow + r]![boxCol + c]!);
        }
      }
      const seen = new Set(values);
      if (seen.size !== BOARD_SIZE) return false;
      for (let i = 1; i <= BOARD_SIZE; i++) {
        if (!seen.has(i)) return false;
      }
    }
  }

  return true;
}

// Validate that the solution is a complete valid Sudoku
function isValidSolution(board: number[][]): boolean {
  return hasValidRows(board) && hasValidColumns(board) && hasValidSubgrids(board);
}

// Check that all cells are filled
function hasNoEmptyCells(board: number[][]): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r]![c] === 0 || board[r]![c] === null) {
        return false;
      }
    }
  }

  return true;
}

// Check that original locked values are preserved
function preservesLockedValues(puzzle: Puzzle, solution: number[][]): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const cell = puzzle.grid[r]![c]!;
      if (cell.value !== null) {
        if (solution[r]![c] !== cell.value) {
          return false;
        }
      }
    }
  }

  return true;
}

describe('solvePuzzle', () => {
  describe('Basic Solving', () => {
    it('should solve an empty puzzle', () => {
      const puzzle = createEmptyPuzzle();
      const solution = solvePuzzle(puzzle);

      expect(hasNoEmptyCells(solution)).toBe(true);
      expect(isValidSolution(solution)).toBe(true);
    });

    it('should solve a partially filled puzzle', () => {
      const puzzle = createPartialPuzzle([
        { row: 0, col: 0, value: 5 },
        { row: 0, col: 1, value: 3 },
        { row: 1, col: 0, value: 6 },
        { row: 2, col: 1, value: 9 },
        { row: 2, col: 2, value: 8 },
      ]);

      const solution = solvePuzzle(puzzle);

      expect(hasNoEmptyCells(solution)).toBe(true);
      expect(isValidSolution(solution)).toBe(true);
      expect(preservesLockedValues(puzzle, solution)).toBe(true);
    });

    it('should return a valid solution for a puzzle with many clues', () => {
      const puzzle = createPartialPuzzle([
        { row: 0, col: 0, value: 5 },
        { row: 0, col: 1, value: 3 },
        { row: 0, col: 4, value: 7 },
        { row: 1, col: 0, value: 6 },
        { row: 1, col: 3, value: 1 },
        { row: 1, col: 4, value: 9 },
        { row: 1, col: 5, value: 5 },
        { row: 2, col: 1, value: 9 },
        { row: 2, col: 2, value: 8 },
        { row: 2, col: 7, value: 6 },
        { row: 3, col: 0, value: 8 },
        { row: 3, col: 4, value: 6 },
        { row: 3, col: 8, value: 3 },
        { row: 4, col: 0, value: 4 },
        { row: 4, col: 3, value: 8 },
        { row: 4, col: 5, value: 3 },
        { row: 4, col: 8, value: 1 },
        { row: 5, col: 0, value: 7 },
        { row: 5, col: 4, value: 2 },
        { row: 5, col: 8, value: 6 },
        { row: 6, col: 1, value: 6 },
        { row: 6, col: 6, value: 2 },
        { row: 6, col: 7, value: 8 },
        { row: 7, col: 3, value: 4 },
        { row: 7, col: 4, value: 1 },
        { row: 7, col: 5, value: 9 },
        { row: 7, col: 8, value: 5 },
        { row: 8, col: 4, value: 8 },
        { row: 8, col: 7, value: 7 },
        { row: 8, col: 8, value: 9 },
      ]);

      const solution = solvePuzzle(puzzle);

      expect(hasNoEmptyCells(solution)).toBe(true);
      expect(isValidSolution(solution)).toBe(true);
      expect(preservesLockedValues(puzzle, solution)).toBe(true);
    });
  });

  describe('Solution Validation', () => {
    it('should produce solution with no duplicate numbers in any row, column, or 3x3 subgrid', () => {
      const puzzle = createEmptyPuzzle();
      const solution = solvePuzzle(puzzle);
      expect(isValidSolution(solution)).toBe(true);
    });
  });

  describe('Input Preservation', () => {
    it('should not mutate the original puzzle object', () => {
      const puzzle = createPartialPuzzle([
        { row: 0, col: 0, value: 5 },
        { row: 1, col: 1, value: 3 },
      ]);

      const originalGrid = JSON.parse(JSON.stringify(puzzle.grid));
      solvePuzzle(puzzle);

      expect(puzzle.grid).toEqual(originalGrid);
    });

    it('should preserve locked cell values from input', () => {
      const puzzle = createPartialPuzzle([
        { row: 0, col: 0, value: 5 },
        { row: 0, col: 1, value: 3 },
        { row: 1, col: 0, value: 6 },
        { row: 2, col: 1, value: 9 },
        { row: 2, col: 2, value: 8 },
        { row: 4, col: 4, value: 7 },
      ]);

      const solution = solvePuzzle(puzzle);

      expect(preservesLockedValues(puzzle, solution)).toBe(true);
    });
  });

  describe('Randomization Behavior', () => {
    it('should generate different solutions for empty puzzles due to randomization', () => {
      const puzzle1 = createEmptyPuzzle();
      const puzzle2 = createEmptyPuzzle();

      const solution1 = solvePuzzle(puzzle1);
      const solution2 = solvePuzzle(puzzle2);

      expect(isValidSolution(solution1)).toBe(true);
      expect(isValidSolution(solution2)).toBe(true);

      // Solutions should be different (with very high probability)
      const isDifferent = solution1.some((row, r) =>
        row.some((val, c) => val !== solution2[r]![c]),
      );

      // Note: There's a tiny chance they could be the same, but extremely unlikely
      expect(isDifferent).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle puzzle with minimal clues', () => {
      // A puzzle with only a few cells filled
      const puzzle = createPartialPuzzle([
        { row: 0, col: 0, value: 1 },
        { row: 1, col: 1, value: 2 },
        { row: 2, col: 2, value: 3 },
        { row: 3, col: 3, value: 4 },
        { row: 4, col: 4, value: 5 },
      ]);

      const solution = solvePuzzle(puzzle);

      expect(hasNoEmptyCells(solution)).toBe(true);
      expect(isValidSolution(solution)).toBe(true);
      expect(preservesLockedValues(puzzle, solution)).toBe(true);
    });
  });
});
