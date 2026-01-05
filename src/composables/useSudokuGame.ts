import { ref, computed, watch } from 'vue';
import { generatePuzzle, solvePuzzle } from '@/domain/sudoku';
import { useTimer } from './useTimer';
import type { Difficulty, CellCoordinates } from '@/domain/sudoku/types';
import {
  DEFAULT_DIFFICULTY,
  BOARD_SIZE,
  SCORE_REWARD,
  SCORE_PENALTY,
  TIME_BONUS_BASE,
} from '@/domain/sudoku/constants';
import { isBetween } from '@/utils';
import { findConflictingCells, calculateFinalScore } from '@/domain/sudoku/utils';

function useSudokuGame(options?: { difficulty?: Difficulty }) {
  const puzzle = ref(generatePuzzle(options?.difficulty || DEFAULT_DIFFICULTY));
  const solution = ref(solvePuzzle(puzzle.value));
  const grid = ref(puzzle.value.grid);
  const selected = ref<CellCoordinates | null>(null);
  const score = ref(0);

  const timer = useTimer();

  // Start timer when game is created
  timer.start();

  const isComplete = computed(() => {
    return grid.value.every((row, rowIdx) =>
      row.every((cell, colIdx) => {
        if (cell.locked) return true;

        const solutionValue = solution.value?.[rowIdx]?.[colIdx];
        return cell.value === solutionValue && cell.value;
      }),
    );
  });

  const finalScore = computed(() => calculateFinalScore(score.value, timer.elapsedSeconds.value));

  // Stop the timer when game is complete
  watch(isComplete, (complete) => {
    if (complete) {
      timer.stop();
    }
  });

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

    if (cell.value === value) return;

    const correctValue = solution.value?.[row]?.[col] ?? null;
    const isCorrect = value === correctValue;

    grid.value[row][col] = { ...cell, value, isWrong: !isCorrect };

    // Mark conflicting cells if the value creates duplicates
    const conflicts = findConflictingCells(grid.value, row, col, value);
    conflicts.forEach(({ row: conflictRow, col: conflictCol }) => {
      const conflictCell = grid.value[conflictRow]?.[conflictCol];
      if (conflictCell) {
        grid.value[conflictRow][conflictCol] = { ...conflictCell, isWrong: true };
      }
    });

    if (isCorrect) {
      score.value += SCORE_REWARD;
    } else {
      score.value -= SCORE_PENALTY;
    }
  }

  function reset() {
    timer.reset();
    timer.start();
    score.value = 0;
    // TODO: reset grid
  }

  function newGame(difficulty: Difficulty) {
    timer.stop();
    // TODO: implement new game logic
  }

  return {
    grid,
    selected,
    score,
    finalScore,
    solution,
    elapsedSeconds: timer.elapsedSeconds,
    isComplete,
    selectCell,
    setValue,
    reset,
    newGame,
    stopTimer: timer.stop,
  };
}

export { useSudokuGame };
