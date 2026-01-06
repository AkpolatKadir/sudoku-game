import { describe, it, expect } from 'vitest';
import { findConflictingCells } from './findConflictingCells';
import type { Grid } from '../types';

describe('findConflictingCells()', () => {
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

  it('should return empty array when no conflicts exist', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).toEqual([]);
  });

  it('should detect row conflicts', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[0][3].value = 5;
    grid[0][7].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).toEqual([
      { row: 0, col: 3 },
      { row: 0, col: 7 },
    ]);
  });

  it('should detect column conflicts', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[3][0].value = 5;
    grid[8][0].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).toEqual([
      { row: 3, col: 0 },
      { row: 8, col: 0 },
    ]);
  });

  it('should detect block conflicts', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[1][1].value = 5;
    grid[2][2].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).toEqual([
      { row: 1, col: 1 },
      { row: 2, col: 2 },
    ]);
  });

  it('should detect conflicts in all three categories', () => {
    const grid = createEmptyGrid();
    // Same row
    grid[0][0].value = 5;
    grid[0][5].value = 5;
    // Same column
    grid[7][0].value = 5;
    // Same block
    grid[1][2].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).toContainEqual({ row: 0, col: 5 });
    expect(conflicts).toContainEqual({ row: 7, col: 0 });
    expect(conflicts).toContainEqual({ row: 1, col: 2 });
    expect(conflicts.length).toBe(3);
  });

  it('should ignore the target cell itself', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).not.toContainEqual({ row: 0, col: 0 });
  });

  it('should handle null values in grid', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = null;
    grid[0][1].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    expect(conflicts).toEqual([{ row: 0, col: 1 }]);
  });

  it('should detect conflicts in different 3x3 blocks', () => {
    const grid = createEmptyGrid();
    // Top-left block
    grid[0][0].value = 7;
    // Top-middle block
    grid[0][4].value = 7;
    // Middle-left block
    grid[4][0].value = 7;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 7);
    expect(conflicts).toContainEqual({ row: 0, col: 4 });
    expect(conflicts).toContainEqual({ row: 4, col: 0 });
  });

  it('should remove duplicate entries', () => {
    const grid = createEmptyGrid();
    // Place a value that would create duplicate references
    grid[0][0].value = 5;
    grid[0][1].value = 5;

    const conflicts = findConflictingCells(grid, { row: 0, col: 0 }, 5);
    // Should only appear once even if detected multiple times
    const uniqueConflicts = conflicts.filter((c) => c.row === 0 && c.col === 1);
    expect(uniqueConflicts.length).toBe(1);
  });
});
