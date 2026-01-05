/**
 * Generic Sudoku solver using backtracking with randomized candidate order.
 * Accepts a `Puzzle` (grid of `Cell` values or null) and returns a solved numeric board (9x9 numbers).
 */
import type { Puzzle, CellCoordinates } from './types';
import { range, shuffle } from '@/utils';
import { BOARD_SIZE, SUBGRID_SIZE, EMPTY_CELL, MIN_CELL_VALUE } from './constants';

function isSafe(board: number[][], coordinates: CellCoordinates, val: number) {
  const { row, col } = coordinates;

  for (let i = 0; i < BOARD_SIZE; i++) {
    if (board[row]?.[i] === val) return false;
    if (board[i]?.[col] === val) return false;
  }

  const sr = Math.floor(row / SUBGRID_SIZE) * SUBGRID_SIZE;
  const sc = Math.floor(col / SUBGRID_SIZE) * SUBGRID_SIZE;

  for (let r = 0; r < SUBGRID_SIZE; r++) {
    for (let c = 0; c < SUBGRID_SIZE; c++) {
      if (board[sr + r]?.[sc + c] === val) return false;
    }
  }

  return true;
}

function solveBoard(board: number[][]): boolean {
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r]?.[c] === EMPTY_CELL) {
        const candidates = shuffle(range(BOARD_SIZE).map((n) => MIN_CELL_VALUE + n));

        for (const v of candidates) {
          if (isSafe(board, { row: r, col: c }, v)) {
            board[r]![c] = v;
            if (solveBoard(board)) return true;
            board[r]![c] = EMPTY_CELL;
          }
        }

        return false;
      }
    }
  }

  return true;
}

function solvePuzzle(puzzle: Puzzle): number[][] {
  // convert to numeric board (0 for empty/null)
  const board = puzzle.grid.map((row) => row.map((cell) => cell.value ?? 0));
  const boardCopy = board.map((r) => r.slice());
  solveBoard(boardCopy);

  return boardCopy;
}

export { solvePuzzle };
