import type { Grid } from '../types';

/**
 * Checks if the sudoku game is complete
 * @param grid - The current game grid
 * @param solution - The solution grid
 * @returns true if all non-locked cells match the solution
 */
function isGameComplete(grid: Grid, solution: number[][]): boolean {
  return grid.every((row, rowIdx) =>
    row.every((cell, colIdx) => {
      if (cell.locked) return true;

      const solutionValue = solution?.[rowIdx]?.[colIdx];

      return cell.value === solutionValue && cell.value;
    }),
  );
}

export { isGameComplete };
