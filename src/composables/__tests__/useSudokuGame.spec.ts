import { useSudokuGame } from '../useSudokuGame';
import { SCORE_PENALTY, SCORE_REWARD } from '@/domain/sudoku/constants';

function makeEmptyGrid() {
  return Array.from({ length: 9 }, () =>
    Array.from({ length: 9 }, () => ({ value: null, locked: false })),
  );
}

describe('useSudokuGame - selectCell bounds', () => {
  test('ignores out-of-bounds selection and allows valid selection', () => {
    const s = useSudokuGame();
    s.grid.value = makeEmptyGrid();

    s.selectCell({ row: -1, col: 0 });
    expect(s.selected.value).toBeNull();

    s.selectCell({ row: 0, col: 9 });
    expect(s.selected.value).toBeNull();

    s.selectCell({ row: 0, col: 0 });
    expect(s.selected.value).toEqual({ row: 0, col: 0 });
  });
});

describe('useSudokuGame - setValue', () => {
  test('sets value when move is valid', () => {
    const s = useSudokuGame();
    s.grid.value = makeEmptyGrid();
    s.selectCell({ row: 0, col: 0 });

    s.setValue(5);

    expect(s.grid.value[0][0].value).toBe(5);
  });

  test('sets value and marks wrong when move is invalid (or incorrect)', () => {
    const s = useSudokuGame();
    const g = makeEmptyGrid();
    g[0][1].value = 5;
    s.grid.value = g;
    s.selectCell({ row: 0, col: 0 });

    s.setValue(5);

    expect(s.grid.value[0][0].value).toBe(5);
    expect(s.grid.value[0][0].isWrong).toBe(true);
    expect(s.score.value).toBe(-SCORE_PENALTY);
  });

  test('updates score on valid and invalid moves', () => {
    const s = useSudokuGame();
    s.grid.value = makeEmptyGrid();
    s.selectCell({ row: 0, col: 0 });

    expect(s.score.value).toBe(0);

    s.setValue(5);

    expect(s.grid.value[0][0].value).toBe(5);
    expect(s.grid.value[0][0].isWrong).toBe(false);
    expect(s.score.value).toBe(SCORE_REWARD);

    s.selectCell({ row: 0, col: 1 });
    s.setValue(5);

    expect(s.grid.value[0][1].value).toBe(5);
    expect(s.grid.value[0][1].isWrong).toBe(true);
    expect(s.score.value).toBe(SCORE_REWARD - SCORE_PENALTY);
  });
});
