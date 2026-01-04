import { ref, computed } from 'vue';
import { generatePuzzle, solvePuzzle, isMoveValid } from '@/domain/sudoku';
import type { Difficulty, CellCoordinates } from '@/domain/sudoku/types';
import { DEFAULT_DIFFICULTY } from '@/domain/sudoku/constants';
import { BOARD_SIZE } from '@/domain/sudoku/constants';
import { isBetween } from '@/domain/sudoku/utils';

function useSudokuGame(options?: { difficulty?: Difficulty }) {
  const puzzle = ref(generatePuzzle(options?.difficulty || DEFAULT_DIFFICULTY));
  const solution = ref(solvePuzzle(puzzle.value));
  const grid = ref(puzzle.value.grid);
  const selected = ref<CellCoordinates | null>(null);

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

    if (!isMoveValid(grid.value, { row, col }, value)) {
      // TODO: Mark error here
      return;
    }

    grid.value[row]![col] = { ...cell, value };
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
    isComplete,
    selectCell,
    setValue,
    reset,
    newGame,
  };
}

export { useSudokuGame };
