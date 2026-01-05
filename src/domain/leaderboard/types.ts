import type { Difficulty } from '@/domain/sudoku/types';

interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  difficulty: Difficulty;
  timestamp: number;
}

interface Leaderboard {
  entries: LeaderboardEntry[];
}

const MAX_ENTRIES_PER_DIFFICULTY = 3;
const LEADERBOARD_STORAGE_KEY = 'sudoku-leaderboard';

export { MAX_ENTRIES_PER_DIFFICULTY, LEADERBOARD_STORAGE_KEY };
export type { LeaderboardEntry, Leaderboard };
