import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  loadLeaderboard,
  saveLeaderboard,
  updateLeaderboard,
  getTopEntriesByDifficulty,
  getAllEntriesByDifficulty,
} from '../utils';
import { LEADERBOARD_STORAGE_KEY } from '../types';
import type { LeaderboardEntry } from '../types';

describe('Leaderboard Utils', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('loadLeaderboard', () => {
    it('should return empty leaderboard when nothing is stored', () => {
      const result = loadLeaderboard();
      expect(result.entries).toEqual([]);
    });

    it('should return stored leaderboard data', () => {
      const entry: LeaderboardEntry = {
        id: '1',
        playerName: 'Player 1',
        score: 100,
        difficulty: 'beginner',
        timestamp: 12345,
      };
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify({ entries: [entry] }));

      const result = loadLeaderboard();
      expect(result.entries).toHaveLength(1);
      expect(result.entries[0]).toEqual(entry);
    });

    it('should return empty leaderboard on corrupted data', () => {
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, 'invalid json');

      const result = loadLeaderboard();
      expect(result.entries).toEqual([]);
    });
  });

  describe('saveLeaderboard', () => {
    it('should save leaderboard to localStorage', () => {
      const entry: LeaderboardEntry = {
        id: '1',
        playerName: 'Player 1',
        score: 100,
        difficulty: 'beginner',
        timestamp: 12345,
      };
      const leaderboard = { entries: [entry] };

      saveLeaderboard(leaderboard);

      const stored = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
      expect(stored).toBeDefined();
      const parsed = JSON.parse(stored!);
      expect(parsed.entries).toHaveLength(1);
      expect(parsed.entries[0]).toEqual(entry);
    });
  });

  describe('updateLeaderboard', () => {
    it('should add new entry to leaderboard', () => {
      const entry: LeaderboardEntry = {
        id: '1',
        playerName: 'Player 1',
        score: 100,
        difficulty: 'beginner',
        timestamp: 12345,
      };

      updateLeaderboard(entry);

      const result = loadLeaderboard();
      expect(result.entries).toHaveLength(1);
      expect(result.entries[0]).toEqual(entry);
    });

    it('should keep top 3 entries per difficulty', () => {
      const entries: LeaderboardEntry[] = [
        { id: '1', playerName: 'P1', score: 100, difficulty: 'beginner', timestamp: 1 },
        { id: '2', playerName: 'P2', score: 200, difficulty: 'beginner', timestamp: 2 },
        { id: '3', playerName: 'P3', score: 300, difficulty: 'beginner', timestamp: 3 },
        { id: '4', playerName: 'P4', score: 400, difficulty: 'beginner', timestamp: 4 },
      ];

      entries.forEach((entry) => updateLeaderboard(entry));

      const result = loadLeaderboard();
      const beginnerEntries = result.entries.filter((e) => e.difficulty === 'beginner');
      expect(beginnerEntries).toHaveLength(3);
      // Should keep top 3 by score (400, 300, 200)
      expect(beginnerEntries[0].score).toBe(400);
      expect(beginnerEntries[1].score).toBe(300);
      expect(beginnerEntries[2].score).toBe(200);
    });

    it('should sort entries by score descending within difficulty', () => {
      const entries: LeaderboardEntry[] = [
        { id: '1', playerName: 'P1', score: 100, difficulty: 'beginner', timestamp: 1 },
        { id: '2', playerName: 'P2', score: 300, difficulty: 'beginner', timestamp: 2 },
        { id: '3', playerName: 'P3', score: 200, difficulty: 'beginner', timestamp: 3 },
      ];

      entries.forEach((entry) => updateLeaderboard(entry));

      const result = loadLeaderboard();
      const beginnerEntries = result.entries.filter((e) => e.difficulty === 'beginner');
      expect(beginnerEntries[0].score).toBe(300);
      expect(beginnerEntries[1].score).toBe(200);
      expect(beginnerEntries[2].score).toBe(100);
    });

    it('should maintain separate leaderboards per difficulty', () => {
      const entries: LeaderboardEntry[] = [
        { id: '1', playerName: 'Beginner1', score: 100, difficulty: 'beginner', timestamp: 1 },
        {
          id: '2',
          playerName: 'Intermediate1',
          score: 200,
          difficulty: 'intermediate',
          timestamp: 2,
        },
        { id: '3', playerName: 'Hard1', score: 300, difficulty: 'hard', timestamp: 3 },
      ];

      entries.forEach((entry) => updateLeaderboard(entry));

      const result = loadLeaderboard();
      expect(result.entries.filter((e) => e.difficulty === 'beginner')).toHaveLength(1);
      expect(result.entries.filter((e) => e.difficulty === 'intermediate')).toHaveLength(1);
      expect(result.entries.filter((e) => e.difficulty === 'hard')).toHaveLength(1);
    });
  });

  describe('getTopEntriesByDifficulty', () => {
    it('should return top entries for specific difficulty', () => {
      const entries: LeaderboardEntry[] = [
        { id: '1', playerName: 'Beginner1', score: 100, difficulty: 'beginner', timestamp: 1 },
        {
          id: '2',
          playerName: 'Intermediate1',
          score: 200,
          difficulty: 'intermediate',
          timestamp: 2,
        },
        { id: '3', playerName: 'Hard1', score: 300, difficulty: 'hard', timestamp: 3 },
      ];

      entries.forEach((entry) => updateLeaderboard(entry));

      const result = getTopEntriesByDifficulty('beginner');
      expect(result).toHaveLength(1);
      expect(result[0].playerName).toBe('Beginner1');
    });

    it('should return empty array if no entries for difficulty', () => {
      const result = getTopEntriesByDifficulty('beginner');
      expect(result).toEqual([]);
    });

    it('should respect max entries per difficulty', () => {
      const entries: LeaderboardEntry[] = [
        { id: '1', playerName: 'P1', score: 100, difficulty: 'beginner', timestamp: 1 },
        { id: '2', playerName: 'P2', score: 200, difficulty: 'beginner', timestamp: 2 },
        { id: '3', playerName: 'P3', score: 300, difficulty: 'beginner', timestamp: 3 },
        { id: '4', playerName: 'P4', score: 400, difficulty: 'beginner', timestamp: 4 },
      ];

      entries.forEach((entry) => updateLeaderboard(entry));

      const result = getTopEntriesByDifficulty('beginner');
      expect(result).toHaveLength(3);
    });
  });

  describe('getAllEntriesByDifficulty', () => {
    it('should return map of all difficulties with top entries', () => {
      const entries: LeaderboardEntry[] = [
        { id: '1', playerName: 'Beginner1', score: 100, difficulty: 'beginner', timestamp: 1 },
        {
          id: '2',
          playerName: 'Intermediate1',
          score: 200,
          difficulty: 'intermediate',
          timestamp: 2,
        },
        { id: '3', playerName: 'Hard1', score: 300, difficulty: 'hard', timestamp: 3 },
      ];

      entries.forEach((entry) => updateLeaderboard(entry));

      const result = getAllEntriesByDifficulty();
      expect(result.size).toBe(3);
      expect(result.get('beginner')).toHaveLength(1);
      expect(result.get('intermediate')).toHaveLength(1);
      expect(result.get('hard')).toHaveLength(1);
    });

    it('should return empty map if no entries', () => {
      const result = getAllEntriesByDifficulty();
      expect(result.size).toBe(0);
    });
  });
});
