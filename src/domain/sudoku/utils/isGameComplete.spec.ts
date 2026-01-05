import { isGameComplete } from './isGameComplete';
import type { Grid } from '../types';
import { mockGrid, mockSolution } from '../mocks/sudoku-grid';

describe('isGameComplete()', () => {
  // Helper to create an empty grid
  function createEmptyGrid(): Grid {
    return Array(9)
      .fill(null)
      .map(() =>
        Array(9)
          .fill(null)
          .map(() => ({ value: null, locked: false })),
      );
  }

  const createSolvedGrid = (solution: number[][]): Grid => {
    const grid = createEmptyGrid();

    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        grid[i][j].value = solution[i][j];
      }
    }

    return grid;
  };

  it('returns false for empty grid', () => {
    const grid = createEmptyGrid();
    expect(isGameComplete(grid, mockSolution)).toBe(false);
  });

  it('returns true when all cells match solution', () => {
    const grid = createSolvedGrid(mockSolution);

    expect(isGameComplete(grid, mockSolution)).toBe(true);
  });

  it('returns false when one cell has wrong value', () => {
    const grid = createSolvedGrid(mockSolution);

    grid[4][4].value = grid[4][3].value;

    expect(isGameComplete(grid, mockSolution)).toBe(false);
  });

  it('returns false when a cell is empty', () => {
    const grid = createSolvedGrid(mockSolution);

    grid[2][3].value = null; // Empty cell

    expect(isGameComplete(grid, mockSolution)).toBe(false);
  });

  it('returns false with incomplete mock grid', () => {
    expect(isGameComplete(mockGrid, mockSolution)).toBe(false);
  });
});
