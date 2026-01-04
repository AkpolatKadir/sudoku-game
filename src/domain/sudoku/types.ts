type Difficulty = 'beginner' | 'intermediate' | 'hard' | 'expert';

interface Cell {
  value: number | null;
  locked: boolean;
  /** true when the current value is known to be incorrect compared to the solution */
  isWrong?: boolean;
}

type Grid = Cell[][];

interface Puzzle {
  grid: Grid;
}

interface CellCoordinates {
  row: number;
  col: number;
}

export type { Difficulty, Cell, Grid, Puzzle, CellCoordinates };
