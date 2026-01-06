import { describe, it, expect } from 'vitest';
import { findAllConflicts } from './findAllConflicts';
import { mockGrid } from '../mocks/sudoku-grid';
import { createEmptyGrid } from './createEmptyGrid';
import type { Grid } from '../types';

describe('findAllConflicts()', () => {
  it('should return empty array when no conflicts exist', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[0][1].value = 3;
    grid[1][0].value = 7;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toEqual([]);
  });

  it('should return empty array for valid mock grid', () => {
    const conflicts = findAllConflicts(mockGrid);
    expect(conflicts).toEqual([]);
  });

  it('should detect row conflicts', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[0][3].value = 5;
    grid[0][7].value = 5;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(3);
    expect(conflicts).toContainEqual({ row: 0, col: 0 });
    expect(conflicts).toContainEqual({ row: 0, col: 3 });
    expect(conflicts).toContainEqual({ row: 0, col: 7 });
  });

  it('should detect column conflicts', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[3][0].value = 5;
    grid[8][0].value = 5;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(3);
    expect(conflicts).toContainEqual({ row: 0, col: 0 });
    expect(conflicts).toContainEqual({ row: 3, col: 0 });
    expect(conflicts).toContainEqual({ row: 8, col: 0 });
  });

  it('should detect block conflicts', () => {
    const grid = createEmptyGrid();
    grid[0][0].value = 5;
    grid[1][1].value = 5;
    grid[2][2].value = 5;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(3);
    expect(conflicts).toContainEqual({ row: 0, col: 0 });
    expect(conflicts).toContainEqual({ row: 1, col: 1 });
    expect(conflicts).toContainEqual({ row: 2, col: 2 });
  });

  it('should detect multiple separate conflicts', () => {
    const grid = createEmptyGrid();
    // Row conflict
    grid[0][0].value = 5;
    grid[0][5].value = 5;
    // Column conflict
    grid[3][3].value = 7;
    grid[6][3].value = 7;
    // Block conflict
    grid[4][4].value = 9;
    grid[5][5].value = 9;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(6);
    expect(conflicts).toContainEqual({ row: 0, col: 0 });
    expect(conflicts).toContainEqual({ row: 0, col: 5 });
    expect(conflicts).toContainEqual({ row: 3, col: 3 });
    expect(conflicts).toContainEqual({ row: 6, col: 3 });
    expect(conflicts).toContainEqual({ row: 4, col: 4 });
    expect(conflicts).toContainEqual({ row: 5, col: 5 });
  });

  it('should ignore empty cells', () => {
    const grid = createEmptyGrid();
    // Many empty cells
    grid[0][0].value = null;
    grid[1][1].value = null;
    grid[2][2].value = null;
    // One conflict
    grid[3][0].value = 5;
    grid[3][5].value = 5;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(2);
    expect(conflicts).toContainEqual({ row: 3, col: 0 });
    expect(conflicts).toContainEqual({ row: 3, col: 5 });
  });

  it('should detect conflicts with mock grid when duplicates are added', () => {
    const grid: Grid = JSON.parse(JSON.stringify(mockGrid));
    // Add a duplicate in first row (row 0 already has 4 at col 1)
    grid[0][2].value = 4;

    const conflicts = findAllConflicts(grid);
    expect(conflicts.length).toBeGreaterThan(0);
    expect(conflicts).toContainEqual({ row: 0, col: 1 });
    expect(conflicts).toContainEqual({ row: 0, col: 2 });
  });

  it('should detect conflicts when a duplicate is added to a column in mock grid', () => {
    const grid: Grid = JSON.parse(JSON.stringify(mockGrid));
    // Column 0 already has 6 at row 1, add another 6 at row 2
    grid[2][0].value = 6;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toContainEqual({ row: 1, col: 0 });
    expect(conflicts).toContainEqual({ row: 2, col: 0 });
  });

  it('should detect conflicts when a duplicate is added to a block in mock grid', () => {
    const grid: Grid = JSON.parse(JSON.stringify(mockGrid));
    // Top-left block has 4 at [0,1], add another 4 at [2,2]
    grid[2][2].value = 4;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toContainEqual({ row: 0, col: 1 });
    expect(conflicts).toContainEqual({ row: 2, col: 2 });
  });

  it('should handle a completely empty grid', () => {
    const grid = createEmptyGrid();
    const conflicts = findAllConflicts(grid);
    expect(conflicts).toEqual([]);
  });

  it('should detect all conflicting cells when three cells have the same value in a row', () => {
    const grid = createEmptyGrid();
    grid[4][1].value = 8;
    grid[4][4].value = 8;
    grid[4][7].value = 8;

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(3);
    expect(conflicts).toContainEqual({ row: 4, col: 1 });
    expect(conflicts).toContainEqual({ row: 4, col: 4 });
    expect(conflicts).toContainEqual({ row: 4, col: 7 });
  });

  it('should detect mixed conflicts (row, column, and block)', () => {
    const grid = createEmptyGrid();
    // Same value 5 in various positions that conflict
    grid[0][0].value = 5; // top-left block
    grid[0][8].value = 5; // same row, different block
    grid[8][0].value = 5; // same column, different block
    grid[1][1].value = 5; // same block as [0,0]

    const conflicts = findAllConflicts(grid);
    expect(conflicts).toHaveLength(4);
    expect(conflicts).toContainEqual({ row: 0, col: 0 });
    expect(conflicts).toContainEqual({ row: 0, col: 8 });
    expect(conflicts).toContainEqual({ row: 8, col: 0 });
    expect(conflicts).toContainEqual({ row: 1, col: 1 });
  });
});
