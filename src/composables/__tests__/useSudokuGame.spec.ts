import { useSudokuGame } from '../useSudokuGame';
import { SCORE_PENALTY, SCORE_REWARD } from '@/domain/sudoku/constants';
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
