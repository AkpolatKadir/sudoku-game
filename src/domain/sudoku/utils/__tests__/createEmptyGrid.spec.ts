import { describe, it, expect } from 'vitest';
import { createEmptyGrid } from '../createEmptyGrid';
import { BOARD_SIZE } from '../../constants';

describe('createEmptyGrid()', () => {
  it('should create a grid with correct dimensions', () => {
    const grid = createEmptyGrid();

    expect(grid).toHaveLength(BOARD_SIZE);
    grid.forEach((row) => {
      expect(row).toHaveLength(BOARD_SIZE);
    });
  });

  it('should initialize all cells with null value, locked false, and error false', () => {
    const grid = createEmptyGrid();

    grid.forEach((row) => {
      row.forEach((cell) => {
        expect(cell).toEqual({
          value: null,
          locked: false,
          error: false,
        });
      });
    });
  });

  it('should create a new grid instance on each call', () => {
    const grid1 = createEmptyGrid();
    const grid2 = createEmptyGrid();

    expect(grid1).not.toBe(grid2);
    expect(grid1[0]).not.toBe(grid2[0]);
    expect(grid1[0][0]).not.toBe(grid2[0][0]);
  });
});
