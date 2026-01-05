import { ref, computed, watch } from 'vue';
import { generatePuzzle, solvePuzzle } from '@/domain/sudoku';
import { useTimer } from './useTimer';
import { useLeaderboard } from './useLeaderboard';
import type { Difficulty, CellCoordinates } from '@/domain/sudoku/types';
import {
  DEFAULT_DIFFICULTY,
  BOARD_SIZE,
  SCORE_REWARD,
  SCORE_PENALTY,
  TIME_BONUS_BASE,
} from '@/domain/sudoku/constants';
import { isBetween } from '@/utils';
import { findConflictingCells, calculateFinalScore, isGameComplete } from '@/domain/sudoku/utils';

function useSudokuGame(options?: { difficulty?: Difficulty }) {
  const userId = crypto.randomUUID();
  const username = 'Player';
  const difficulty = ref<Difficulty>(options?.difficulty || DEFAULT_DIFFICULTY);

  const puzzle = ref(generatePuzzle(difficulty.value));
  const solution = ref(solvePuzzle(puzzle.value));
  const grid = ref(puzzle.value.grid);
  const selected = ref<CellCoordinates | null>(null);
  const score = ref(0);
  /**
   * Cell that is currently flashing to indicate a correct entry
   */
  const flashingCell = ref<CellCoordinates | null>(null);

  const timer = useTimer();
  const { addEntry } = useLeaderboard();

  // Start timer when game is created
  timer.start();

  const isComplete = computed(() => isGameComplete(grid.value, solution.value));

  const finalScore = computed(() => calculateFinalScore(score.value, timer.elapsedSeconds.value));

  // Stop the timer and save to leaderboard when game is complete
  watch(isComplete, (complete) => {
    if (complete) {
      timer.stop();
      // Save to leaderboard with default player name
      addEntry({
        id: userId,
        playerName: username,
        score: finalScore.value,
        difficulty: difficulty.value,
        timestamp: Date.now(),
      });
    }
  });

  function selectCell(coordinates: CellCoordinates) {
    const { row, col } = coordinates;

    if (!isBetween(row, 0, BOARD_SIZE - 1) || !isBetween(col, 0, BOARD_SIZE - 1)) return;

    const cell = grid.value[row]?.[col];
    if (!cell || cell.locked) return;

    // Prevent selection of cells with correct values
    const correctValue = solution.value?.[row]?.[col] ?? null;
    if (cell.value === correctValue && cell.value !== null && cell.value !== 0) return;

    flashingCell.value = null;
    selected.value = { row, col };
  }

  function setValue(newValue: number) {
    if (!selected.value) return;

    const { row, col } = selected.value;

    const cell = grid.value[row]?.[col];
    if (!cell) return;

    if (!isBetween(newValue, 1, 9)) return;

    if (cell.value === newValue) return;

    const correctValue = solution.value?.[row]?.[col] ?? null;

    // Prevent changing cells that already have the correct value set
    if (cell.value === correctValue && cell.value !== null) return;

    const isCorrect = newValue === correctValue;

    grid.value[row][col] = { ...cell, value: newValue, isWrong: !isCorrect };

    // Mark conflicting cells if the value creates duplicates
    const conflicts = findConflictingCells(grid.value, row, col, newValue);
    conflicts.forEach(({ row: conflictRow, col: conflictCol }) => {
      const conflictCell = grid.value[conflictRow]?.[conflictCol];
      if (conflictCell) {
        grid.value[conflictRow][conflictCol] = { ...conflictCell, isWrong: true };
      }
    });

    if (isCorrect) {
      score.value += SCORE_REWARD;
      // Trigger flash effect - CSS animation will handle timing
      flashingCell.value = { row, col };
    } else {
      score.value -= SCORE_PENALTY;
    }
  }

  function newGame() {
    timer.stop();
    timer.reset();
    timer.start();
    score.value = 0;
    selected.value = null;
    const newPuzzle = generatePuzzle(difficulty.value);
    puzzle.value = newPuzzle;
    solution.value = solvePuzzle(newPuzzle);
    grid.value = newPuzzle.grid;
  }

  return {
    grid,
    selected,
    score,
    finalScore,
    solution,
    difficulty,
    elapsedSeconds: timer.elapsedSeconds,
    isComplete,
    flashingCell,
    selectCell,
    setValue,
    newGame,
    stopTimer: timer.stop,
  };
}

export { useSudokuGame };
