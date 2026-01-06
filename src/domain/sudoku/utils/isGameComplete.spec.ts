import { describe, it, expect } from 'vitest';
import { isGameComplete } from './isGameComplete';
import type { Grid } from '../types';
import { createEmptyGrid } from './createEmptyGrid';
import { mockGrid, mockSolution } from '../mocks/sudoku-grid';

describe('isGameComplete()', () => {
  const createSolvedGrid = (solution: number[][]): Grid => {
    const grid = createEmptyGrid();

    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        grid[i][j].value = solution[i][j];
      }
    }

    return grid;
  };

  it('should return false for empty grid', () => {
    const grid = createEmptyGrid();
    expect(isGameComplete(grid, mockSolution)).toBe(false);
  });

  it('should return true when all cells match solution', () => {
    const grid = createSolvedGrid(mockSolution);

    expect(isGameComplete(grid, mockSolution)).toBe(true);
  });

  it('should return false when one cell has error value', () => {
    const grid = createSolvedGrid(mockSolution);

    grid[4][4].value = grid[4][3].value;

    expect(isGameComplete(grid, mockSolution)).toBe(false);
  });

  it('should return false when a cell is empty', () => {
    const grid = createSolvedGrid(mockSolution);

    grid[2][3].value = null; // Empty cell

    expect(isGameComplete(grid, mockSolution)).toBe(false);
  });

  it('should return false with incomplete mock grid', () => {
    expect(isGameComplete(mockGrid, mockSolution)).toBe(false);
  });
});
