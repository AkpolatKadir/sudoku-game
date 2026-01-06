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
} from '@/domain/sudoku/constants';
import { isBetween } from '@/utils';
import {
  findAllConflicts,
  calculateFinalScore,
  calculateHintPenalty,
  isGameComplete,
} from '@/domain/sudoku/utils';

function useSudokuGame(options?: { difficulty?: Difficulty }) {
  const userId = crypto.randomUUID();
  const username = 'Player'; // TODO: Make it dynamic
  const difficulty = ref<Difficulty>(options?.difficulty || DEFAULT_DIFFICULTY);

  const puzzle = ref(generatePuzzle(difficulty.value));
  const solution = ref(solvePuzzle(puzzle.value));
  const grid = ref(puzzle.value.grid);
  const selected = ref<CellCoordinates | null>(null);
  const score = ref(0);
  const hintsUsed = ref(0);
  /**
   * Cell that is currently flashing to indicate a correct entry
   */
  const flashingCell = ref<CellCoordinates | null>(null);

  const timer = useTimer();
  const { addEntry } = useLeaderboard();

  timer.start();

  const isComplete = computed(() => isGameComplete(grid.value, solution.value));

  const finalScore = computed(() => calculateFinalScore(score.value, timer.elapsedSeconds.value));

  const conflicts = computed(() => findAllConflicts(grid.value));

  watch(isComplete, (complete) => {
    if (complete) {
      timer.stop();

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

    // Prevent selecting cells with correct values
    if (!cell.error && cell.value) return;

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

    grid.value[row][col] = { ...cell, value: newValue, error: !isCorrect };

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
    hintsUsed.value = 0;
    selected.value = null;
    const newPuzzle = generatePuzzle(difficulty.value);
    puzzle.value = newPuzzle;
    solution.value = solvePuzzle(newPuzzle);
    grid.value = newPuzzle.grid;
  }

  function getHint() {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const cell = grid.value[row][col];
        const correctValue = solution.value?.[row]?.[col];

        // Skip locked cells or cells that are already correct
        if (cell.locked || (cell.value === correctValue && cell.value !== null)) {
          continue;
        }

        grid.value[row][col] = {
          ...cell,
          value: correctValue,
          error: false,
        };

        const penalty = calculateHintPenalty(hintsUsed.value);
        score.value -= penalty;
        hintsUsed.value++;

        // Flash the cell to show it was filled by hint
        flashingCell.value = { row, col };

        return;
      }
    }
  }

  return {
    grid,
    selected,
    score,
    hintsUsed,
    finalScore,
    solution,
    difficulty,
    elapsedSeconds: timer.elapsedSeconds,
    isComplete,
    flashingCell,
    conflicts,
    selectCell,
    setValue,
    newGame,
    getHint,
    stopTimer: timer.stop,
  };
}

export { useSudokuGame };
