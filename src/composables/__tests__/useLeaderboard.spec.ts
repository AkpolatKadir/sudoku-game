import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useLeaderboard } from '../useLeaderboard';
import type { LeaderboardEntry } from '@/domain/leaderboard/types';
import type { Difficulty } from '@/domain/sudoku/types';

// Mock the leaderboard module
vi.mock('@/domain/leaderboard', () => ({
  LeaderboardStorage: {
    add: vi.fn((entry: LeaderboardEntry) => {
      const stored = localStorage.getItem('sudoku-leaderboard');
      const leaderboard = stored ? JSON.parse(stored) : { entries: [] };
      leaderboard.entries.push(entry);
      localStorage.setItem('sudoku-leaderboard', JSON.stringify(leaderboard));

      return leaderboard;
    }),
    getAllByDifficulty: vi.fn(() => {
      const stored = localStorage.getItem('sudoku-leaderboard');
      if (!stored) return new Map();
      const data = JSON.parse(stored);
      const map = new Map<Difficulty, LeaderboardEntry[]>();
      const difficulties = new Set(data.entries.map((e: LeaderboardEntry) => e.difficulty));
      for (const diff of difficulties) {
        map.set(
          diff as Difficulty,
          data.entries.filter((e: LeaderboardEntry) => e.difficulty === diff),
        );
      }

      return map;
    }),
  },
}));

describe('useLeaderboard', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty leaderboard entries', () => {
    const { leaderboardEntries } = useLeaderboard();
    expect(leaderboardEntries.value.size).toBe(0);
  });

  it('should add entry and update leaderboard', () => {
    const { addEntry, beginnerEntries } = useLeaderboard();

    const entry: LeaderboardEntry = {
      id: '1',
      playerName: 'Test Player',
      score: 100,
      difficulty: 'beginner',
      timestamp: Date.now(),
    };

    addEntry(entry);

    expect(beginnerEntries.value).toHaveLength(1);
    expect(beginnerEntries.value[0]).toMatchObject({
      playerName: 'Test Player',
      score: 100,
    });
  });

  it('should load leaderboard on demand', () => {
    const entry: LeaderboardEntry = {
      id: '1',
      playerName: 'Existing Player',
      score: 200,
      difficulty: 'intermediate',
      timestamp: Date.now(),
    };

    localStorage.setItem(
      'sudoku-leaderboard',
      JSON.stringify({
        entries: [entry],
      }),
    );

    const { loadLeaderboard, intermediateEntries } = useLeaderboard();
    loadLeaderboard();

    expect(intermediateEntries.value).toHaveLength(1);
  });

  it('should handle multiple entries for different difficulties', () => {
    const { addEntry, beginnerEntries, intermediateEntries, hardEntries, expertEntries } =
      useLeaderboard();

    const beginnerEntry: LeaderboardEntry = {
      id: '1',
      playerName: 'Beginner Player',
      score: 100,
      difficulty: 'beginner',
      timestamp: Date.now(),
    };

    addEntry(beginnerEntry);

    expect(beginnerEntries.value).toHaveLength(1);
    expect(intermediateEntries.value).toHaveLength(0);
    expect(hardEntries.value).toHaveLength(0);
    expect(expertEntries.value).toHaveLength(0);
  });
});
