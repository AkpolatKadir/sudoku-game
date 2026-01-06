import { useSudokuGame } from '../useSudokuGame';
import {
  HINT_PENALTY_BASE,
  HINT_PENALTY_INCREMENT,
  SCORE_PENALTY,
  SCORE_REWARD,
} from '@/domain/sudoku/constants';
import { mockGrid, mockSolution } from '@/domain/sudoku/mocks/sudoku-grid';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('useSudokuGame - selectCell bounds', () => {
  it('should ignore out-of-bounds selection and allow valid selection', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));

    s.selectCell({ row: -1, col: 0 });
    expect(s.selected.value).toBeNull();

    s.selectCell({ row: 0, col: 9 });
    expect(s.selected.value).toBeNull();

    s.selectCell({ row: 0, col: 0 });
    expect(s.selected.value).toEqual({ row: 0, col: 0 });
  });
});

describe('useSudokuGame - setValue', () => {
  it('should increase score on correct move', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));
    s.selectCell({ row: 0, col: 0 });

    const correctValue = mockSolution[0][0];

    s.setValue(correctValue);

    expect(s.grid.value[0][0].value).toBe(correctValue);
    expect(s.grid.value[0][0].error).toBe(false);
    expect(s.score.value).toBe(SCORE_REWARD);
  });

  it('should decrease score on wrong move', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));
    s.selectCell({ row: 0, col: 0 });

    const wrongValue = mockSolution[0][1];

    s.setValue(wrongValue);

    expect(s.grid.value[0][0].value).toBe(wrongValue);
    expect(s.grid.value[0][0].error).toBe(true);
    expect(s.score.value).toBe(-SCORE_PENALTY);
  });

  it('should accumulate score on valid and invalid moves', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));
    s.selectCell({ row: 0, col: 0 });

    expect(s.score.value).toBe(0);

    const correctValue = mockSolution[0][0];
    s.setValue(correctValue);

    expect(s.grid.value[0][0].value).toBe(correctValue);
    expect(s.grid.value[0][0].error).toBe(false);
    expect(s.score.value).toBe(SCORE_REWARD);

    s.selectCell({ row: 0, col: 2 });
    const wrongValue = mockSolution[0][1];
    s.setValue(wrongValue);

    expect(s.grid.value[0][2].value).toBe(wrongValue);
    expect(s.grid.value[0][2].error).toBe(true);
    expect(s.score.value).toBe(SCORE_REWARD - SCORE_PENALTY);
  });
});

describe('useSudokuGame - timer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should start timer and increment elapsed seconds', () => {
    const s = useSudokuGame();

    expect(s.elapsedSeconds.value).toBe(0);

    vi.advanceTimersByTime(1000);
    expect(s.elapsedSeconds.value).toBe(1);

    vi.advanceTimersByTime(2000);
    expect(s.elapsedSeconds.value).toBe(3);
  });

  it('should stop timer and reset on newGame', () => {
    const s = useSudokuGame();

    vi.advanceTimersByTime(5000);
    expect(s.elapsedSeconds.value).toBe(5);

    s.newGame();
    expect(s.elapsedSeconds.value).toBe(0);

    vi.advanceTimersByTime(1000);
    expect(s.elapsedSeconds.value).toBe(1);
  });
});

describe('useSudokuGame - hint system', () => {
  it('should fill first empty cell with correct value and apply -3 penalty for first hint', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));

    const initialScore = s.score.value;

    s.getHint();

    expect(s.hintsUsed.value).toBe(1);
    expect(s.score.value).toBe(initialScore - 3);

    // Find the first non-locked cell and verify it's filled correctly
    let foundFilledCell = false;
    for (let row = 0; row < 9 && !foundFilledCell; row++) {
      for (let col = 0; col < 9 && !foundFilledCell; col++) {
        if (!mockGrid[row][col].locked && mockGrid[row][col].value === null) {
          expect(s.grid.value[row][col].value).toBe(mockSolution[row][col]);
          expect(s.grid.value[row][col].error).toBe(false);
          foundFilledCell = true;
        }
      }
    }
  });

  it('should apply progressive penalties: -3, -4, -5, etc.', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));

    const initialScore = s.score.value;

    // First hint: -3
    s.getHint();
    expect(s.hintsUsed.value).toBe(1);
    expect(s.score.value).toBe(initialScore - HINT_PENALTY_BASE);

    // Second hint: -4
    s.getHint();
    expect(s.hintsUsed.value).toBe(2);
    expect(s.score.value).toBe(
      initialScore - HINT_PENALTY_BASE - (HINT_PENALTY_BASE + HINT_PENALTY_INCREMENT),
    );

    // Third hint: -5
    s.getHint();
    expect(s.hintsUsed.value).toBe(3);
    expect(s.score.value).toBe(
      initialScore -
        HINT_PENALTY_BASE -
        (HINT_PENALTY_BASE + HINT_PENALTY_INCREMENT) -
        (HINT_PENALTY_BASE + 2 * HINT_PENALTY_INCREMENT),
    );
  });

  it('should reset hints counter on new game', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));

    s.getHint();
    s.getHint();
    expect(s.hintsUsed.value).toBe(2);

    s.newGame();
    expect(s.hintsUsed.value).toBe(0);
    expect(s.score.value).toBe(0);
  });

  it('should skip locked cells when providing hints', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));

    s.getHint();

    // Verify that the hint didn't fill a locked cell
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (mockGrid[row][col].locked) {
          expect(s.grid.value[row][col].value).toBe(mockGrid[row][col].value);
        }
      }
    }
  });

  it('should flash the cell that was filled by hint', () => {
    const s = useSudokuGame();
    s.grid.value = JSON.parse(JSON.stringify(mockGrid));
    s.solution.value = JSON.parse(JSON.stringify(mockSolution));

    s.getHint();

    expect(s.flashingCell.value).not.toBeNull();
    expect(s.flashingCell.value).toHaveProperty('row');
    expect(s.flashingCell.value).toHaveProperty('col');
  });
});
