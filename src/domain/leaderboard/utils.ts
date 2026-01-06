import type { LeaderboardEntry, Leaderboard } from './types';
import { MAX_ENTRIES_PER_DIFFICULTY, LEADERBOARD_STORAGE_KEY } from './types';
import type { Difficulty } from '@/domain/sudoku/types';

export function loadLeaderboard(): Leaderboard {
  try {
    const stored = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    if (!stored) {
      return { entries: [] };
    }

    return JSON.parse(stored);
  } catch {
    return { entries: [] };
  }
}

export function saveLeaderboard(leaderboard: Leaderboard): void {
  localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(leaderboard));
}

export function updateLeaderboard(entry: LeaderboardEntry): Leaderboard {
  const leaderboard = loadLeaderboard();
  leaderboard.entries.push(entry);

  // Sort entries by score (descending)
  leaderboard.entries.sort((a, b) => {
    // Group by difficulty first, then sort by score
    if (a.difficulty !== b.difficulty) {
      return a.difficulty.localeCompare(b.difficulty);
    }

    return b.score - a.score;
  });

  // Keep only top MAX_ENTRIES_PER_DIFFICULTY for each difficulty
  const difficulties = new Set(leaderboard.entries.map((e) => e.difficulty));
  const keepEntries: LeaderboardEntry[] = [];

  for (const difficulty of difficulties) {
    const difficultyEntries = leaderboard.entries
      .filter((e) => e.difficulty === difficulty)
      .slice(0, MAX_ENTRIES_PER_DIFFICULTY);
    keepEntries.push(...difficultyEntries);
  }

  leaderboard.entries = keepEntries;
  saveLeaderboard(leaderboard);

  return leaderboard;
}

export function getTopEntriesByDifficulty(difficulty: Difficulty): LeaderboardEntry[] {
  const leaderboard = loadLeaderboard();

  return leaderboard.entries
    .filter((e) => e.difficulty === difficulty)
    .slice(0, MAX_ENTRIES_PER_DIFFICULTY);
}

export function getAllEntriesByDifficulty(): Map<Difficulty, LeaderboardEntry[]> {
  const leaderboard = loadLeaderboard();
  const result = new Map<Difficulty, LeaderboardEntry[]>();

  const difficulties = new Set(leaderboard.entries.map((e) => e.difficulty));
  for (const difficulty of difficulties) {
    result.set(
      difficulty,
      leaderboard.entries
        .filter((e) => e.difficulty === difficulty)
        .slice(0, MAX_ENTRIES_PER_DIFFICULTY),
    );
  }

  return result;
}
