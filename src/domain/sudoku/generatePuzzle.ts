/**
 * Generates a Sudoku puzzle: a 9x9 grid of cells { value: number | null, locked: boolean }
 * Difficulty controls how many cells remain visible (locked).
 */
import { solvePuzzle } from './solvePuzzle';
import type { Grid, Puzzle, Difficulty } from './types';
import { range, shuffle } from './utils';
import { BOARD_SIZE, BOARD_AREA } from './constants';

function generateFullSolution(): number[][] {
  const emptyGrid: Grid = range(9).map(() =>
    range(9).map(() => ({ value: null, locked: false, isWrong: false })),
  );

  return solvePuzzle({ grid: emptyGrid });
}

/**
 * Determines and returns the range of visible cells based on difficulty.
 * @param difficulty Difficulty level
 * @returns [minVisible, maxVisible]
 */
function getRangeByDifficulty(difficulty: Difficulty): [number, number] {
  switch (difficulty) {
    case 'intermediate':
    case 'hard':
      return [28, 32];
    case 'expert':
      return [24, 28];
    case 'beginner':
    default:
      return [36, 40];
  }
}

function generatePuzzle(difficulty: Difficulty): Puzzle {
  const solution = generateFullSolution();

  const [minVisible, maxVisible] = getRangeByDifficulty(difficulty);
  const visible = Math.floor(Math.random() * (maxVisible - minVisible + 1)) + minVisible;

  // Start with all cells visible (locked), then remove until we reach target visible count
  const cells = range(BOARD_AREA).map((i) => ({
    row: Math.floor(i / BOARD_SIZE),
    col: i % BOARD_SIZE,
  }));

  // shuffle removal order
  shuffle(cells);

  const grid: Grid = range(BOARD_SIZE).map((r) =>
    range(BOARD_SIZE).map((c) => ({
      value: solution[r]?.[c] ?? null,
      locked: true,
      isWrong: false,
    })),
  );

  let remainingVisible = BOARD_AREA;
  let idx = 0;

  while (remainingVisible > visible && idx < cells.length) {
    const cell = cells[idx++];
    if (!cell) break;
    const { row, col } = cell;

    const targetCell = grid[row]?.[col];
    if (!targetCell) continue;

    if (targetCell.value !== null) {
      targetCell.value = null;
      targetCell.locked = false;
      remainingVisible--;
    }
  }

  return { grid };
}

export { generatePuzzle };
