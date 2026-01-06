import { SUBGRID_SIZE, BOARD_SIZE } from '../constants';
import type { CellCoordinates, Grid, Cell } from '../types';

/**
 * Finds all cells that conflict with a given value at a specific position.
 * Returns coordinates of cells in the same row, column, or 3x3 block that have the same value.
 */
function findConflictingCells(
  grid: Grid,
  coordinates: CellCoordinates,
  value: Cell['value'],
): CellCoordinates[] {
  const { row, col } = coordinates;
  const conflicts: CellCoordinates[] = [];

  // Check row for duplicates
  for (let c = 0; c < BOARD_SIZE; c++) {
    if (c !== col && grid[row]?.[c]?.value === value) {
      conflicts.push({ row, col: c });
    }
  }

  // Check column for duplicates
  for (let r = 0; r < BOARD_SIZE; r++) {
    if (r !== row && grid[r]?.[col]?.value === value) {
      conflicts.push({ row: r, col });
    }
  }

  // Check 3x3 block for duplicates
  const blockStartRow = Math.floor(row / SUBGRID_SIZE) * SUBGRID_SIZE;
  const blockStartCol = Math.floor(col / SUBGRID_SIZE) * SUBGRID_SIZE;

  for (let r = blockStartRow; r < blockStartRow + SUBGRID_SIZE; r++) {
    for (let c = blockStartCol; c < blockStartCol + SUBGRID_SIZE; c++) {
      if ((r !== row || c !== col) && grid[r]?.[c]?.value === value) {
        conflicts.push({ row: r, col: c });
      }
    }
  }

  // Remove duplicates
  return Array.from(new Map(conflicts.map((c) => [`${c.row}-${c.col}`, c])).values());
}

export { findConflictingCells };
