import { computed, ref } from 'vue';
import { LeaderboardStorage } from '@/domain/leaderboard';
import type { LeaderboardEntry } from '@/domain/leaderboard/types';
import type { Difficulty } from '@/domain/sudoku/types';

function useLeaderboard() {
  const leaderboardEntries = ref<Map<Difficulty, LeaderboardEntry[]>>(new Map());

  function loadLeaderboard() {
    leaderboardEntries.value = LeaderboardStorage.getAllByDifficulty();
  }

  function addEntry(entry: LeaderboardEntry) {
    LeaderboardStorage.add(entry);
    loadLeaderboard();
  }

  const beginnerEntries = computed(() => leaderboardEntries.value.get('beginner') ?? []);
  const intermediateEntries = computed(() => leaderboardEntries.value.get('intermediate') ?? []);
  const hardEntries = computed(() => leaderboardEntries.value.get('hard') ?? []);
  const expertEntries = computed(() => leaderboardEntries.value.get('expert') ?? []);

  // Load on initialization
  loadLeaderboard();

  return {
    leaderboardEntries,
    beginnerEntries,
    intermediateEntries,
    hardEntries,
    expertEntries,
    addEntry,
    loadLeaderboard,
  };
}

export { useLeaderboard };
