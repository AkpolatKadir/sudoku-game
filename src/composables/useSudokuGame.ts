import { ref, computed } from 'vue';
import { generatePuzzle, solvePuzzle } from '@/domain/sudoku';
import type { Difficulty, CellCoordinates } from '@/domain/sudoku/types';
import {
  DEFAULT_DIFFICULTY,
  BOARD_SIZE,
  SCORE_REWARD,
  SCORE_PENALTY,
} from '@/domain/sudoku/constants';
import { isBetween } from '@/domain/sudoku/utils';

function useSudokuGame(options?: { difficulty?: Difficulty }) {
  const puzzle = ref(generatePuzzle(options?.difficulty || DEFAULT_DIFFICULTY));
  const solution = ref(solvePuzzle(puzzle.value));
  const grid = ref(puzzle.value.grid);
  const selected = ref<CellCoordinates | null>(null);
  const score = ref(0);

  // TODO: implement isComplete logic
  const isComplete = computed(() => false);

  function selectCell(coordinates: CellCoordinates) {
    const { row, col } = coordinates;

    if (!isBetween(row, 0, BOARD_SIZE - 1) || !isBetween(col, 0, BOARD_SIZE - 1)) return;

    const cell = grid.value[row]?.[col];
    if (!cell || cell.locked) return;

    selected.value = { row, col };
  }

  function setValue(value: number) {
    if (!selected.value) return;

    const { row, col } = selected.value;

    const cell = grid.value[row]?.[col];
    if (!cell) return;

    if (!isBetween(value, 1, 9)) return;

    const correctValue = solution.value?.[row]?.[col] ?? null;
    const isCorrect = value === correctValue;

    grid.value[row][col] = { ...cell, value, isWrong: !isCorrect };

    if (isCorrect) {
      score.value += SCORE_REWARD;
    } else {
      score.value -= SCORE_PENALTY;
    }
  }

  function reset() {
    // TODO: implement reset
  }

  function newGame(difficulty: Difficulty) {
    // TODO: implement new game logic
  }

  return {
    grid,
    selected,
    score,
    isComplete,
    selectCell,
    setValue,
    reset,
    newGame,
  };
}

export { useSudokuGame };
