import type { LeaderboardEntry, Leaderboard } from './types';
import { MAX_ENTRIES_PER_DIFFICULTY, LEADERBOARD_STORAGE_KEY } from './types';
import type { Difficulty } from '@/domain/sudoku/types';
import { LocalStorage } from '@/utils/localStorage';

export class LeaderboardStorage {
  private static storage = new LocalStorage<Leaderboard>(LEADERBOARD_STORAGE_KEY);

  /**
   * Load the entire leaderboard from localStorage
   */
  static load(): Leaderboard {
    return this.storage.get() ?? { entries: [] };
  }

  /**
   * Save the leaderboard to localStorage
   */
  static save(leaderboard: Leaderboard): void {
    this.storage.set(leaderboard);
  }

  /**
   * Add a new entry to the leaderboard and maintain top entries per difficulty
   */
  static add(entry: LeaderboardEntry): Leaderboard {
    const leaderboard = this.load();
    leaderboard.entries.push(entry);

    // Sort entries by score (descending) and timestamp (ascending for tiebreaker)
    leaderboard.entries.sort((a, b) => {
      // Group by difficulty first, then sort by score
      if (a.difficulty !== b.difficulty) {
        return a.difficulty.localeCompare(b.difficulty);
      }
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      return a.timestamp - b.timestamp;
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
    this.save(leaderboard);

    return leaderboard;
  }

  /**
   * Delete an entry from the leaderboard by ID
   */
  static delete(entryId: string): Leaderboard {
    const leaderboard = this.load();
    const newLeaderboard = leaderboard.entries.filter((e) => e.id !== entryId);
    this.save({ entries: newLeaderboard });

    return { entries: newLeaderboard };
  }

  /**
   * Get top entries for a specific difficulty
   */
  static getByDifficulty(difficulty: Difficulty): LeaderboardEntry[] {
    const leaderboard = this.load();

    return leaderboard.entries
      .filter((e) => e.difficulty === difficulty)
      .slice(0, MAX_ENTRIES_PER_DIFFICULTY);
  }

  /**
   * Get all entries grouped by difficulty
   */
  static getAllByDifficulty(): Map<Difficulty, LeaderboardEntry[]> {
    const leaderboard = this.load();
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

  /**
   * Clear all leaderboard entries
   */
  static clear(): void {
    this.storage.clear();
  }
}
