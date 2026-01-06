import { BOARD_SIZE } from '../constants';
import type { CellCoordinates, Grid } from '../types';
import { findConflictingCells } from './findConflictingCells';

/**
 * Scans the entire grid and returns all cells that have conflicts
 * (duplicate values in the same row, column, or 3x3 block).
 */
function findAllConflicts(grid: Grid): CellCoordinates[] {
  const conflictingCells: CellCoordinates[] = [];

  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const cell = grid[row]?.[col];
      if (!cell || !cell.value) continue;

      const cellConflicts = findConflictingCells(grid, { row, col }, cell.value);
      if (cellConflicts.length > 0) {
        conflictingCells.push({ row, col });
      }
    }
  }

  return conflictingCells;
}

export { findAllConflicts };
