import type { Grid } from '../types';
import { BOARD_SIZE } from '../constants';

function createEmptyGrid(): Grid {
  return Array(BOARD_SIZE)
    .fill(null)
    .map(() =>
      Array(BOARD_SIZE)
        .fill(null)
        .map(() => ({ value: null, locked: false, error: false })),
    );
}

export { createEmptyGrid };
