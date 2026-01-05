import type { Grid, Cell } from '../types';

const mockGrid: Grid = [
  [
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 4,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 6,
      locked: true,
      isWrong: false,
    },
    {
      value: 2,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 1,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: 6,
      locked: true,
      isWrong: false,
    },
    {
      value: 1,
      locked: true,
      isWrong: false,
    },
    {
      value: 8,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 4,
      locked: true,
      isWrong: false,
    },
    {
      value: 2,
      locked: true,
      isWrong: false,
    },
    {
      value: 9,
      locked: true,
      isWrong: false,
    },
    {
      value: 7,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: 2,
      locked: true,
      isWrong: false,
    },
    {
      value: 7,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 9,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 4,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 5,
      locked: true,
      isWrong: false,
    },
    {
      value: 2,
      locked: true,
      isWrong: false,
    },
    {
      value: 3,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 6,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 7,
      locked: true,
      isWrong: false,
    },
    {
      value: 9,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: 1,
      locked: true,
      isWrong: false,
    },
    {
      value: 6,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 4,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 3,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 5,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: 4,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 8,
      locked: true,
      isWrong: false,
    },
    {
      value: 5,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 6,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 5,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
  ],
  [
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 2,
      locked: true,
      isWrong: false,
    },
    {
      value: 1,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 8,
      locked: true,
      isWrong: false,
    },
    {
      value: 9,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 3,
      locked: true,
      isWrong: false,
    },
  ],
  [
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 8,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: 9,
      locked: true,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
    {
      value: null,
      locked: false,
      isWrong: false,
    },
  ],
];

const mockSolution: number[][] = [
  [9, 4, 5, 6, 2, 7, 8, 3, 1],
  [6, 1, 8, 5, 3, 4, 2, 9, 7],
  [2, 7, 3, 8, 9, 1, 5, 6, 4],
  [8, 5, 2, 3, 1, 6, 4, 7, 9],
  [1, 6, 9, 4, 7, 2, 3, 8, 5],
  [4, 3, 7, 9, 8, 5, 1, 2, 6],
  [7, 9, 4, 2, 5, 3, 6, 1, 8],
  [5, 2, 1, 7, 6, 8, 9, 4, 3],
  [3, 8, 6, 1, 4, 9, 7, 5, 2],
];

export { mockGrid, mockSolution };
