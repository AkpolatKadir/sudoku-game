/**
 * Finds all cells that conflict with a given value at a specific position.
 * Returns coordinates of cells in the same row, column, or 3x3 block that have the same value.
 */
function findConflictingCells(
  grid: Array<Array<{ value: number | null }>>,
  row: number,
  col: number,
  value: number,
): Array<{ row: number; col: number }> {
  const conflicts: Array<{ row: number; col: number }> = [];
  const SUBGRID_SIZE = 3;

  // Check row for duplicates
  for (let c = 0; c < 9; c++) {
    if (c !== col && grid[row]?.[c]?.value === value) {
      conflicts.push({ row, col: c });
    }
  }

  // Check column for duplicates
  for (let r = 0; r < 9; r++) {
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
