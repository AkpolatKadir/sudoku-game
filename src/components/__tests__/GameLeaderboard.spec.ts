import { describe, it, expect, beforeEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { ref, computed } from 'vue';
import GameLeaderboard from '../GameLeaderboard.vue';

vi.mock('@/composables/useLeaderboard', () => ({
  useLeaderboard: vi.fn(() => ({
    beginnerEntries: computed(() => []),
    intermediateEntries: computed(() => []),
    hardEntries: computed(() => []),
    expertEntries: computed(() => []),
    leaderboardEntries: ref(new Map()),
    addEntry: vi.fn(),
    loadLeaderboard: vi.fn(),
  })),
}));

describe('GameLeaderboard.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should match snapshot with populated data', async () => {
    const { useLeaderboard } = await import('@/composables/useLeaderboard');
    const mockUseLeaderboard = vi.mocked(useLeaderboard);

    mockUseLeaderboard.mockReturnValue({
      beginnerEntries: computed(() => [
        {
          id: '1',
          playerName: 'Alice',
          score: 150,
          difficulty: 'beginner' as const,
          timestamp: 1704470400000,
        },
        {
          id: '2',
          playerName: 'Bob',
          score: 100,
          difficulty: 'beginner' as const,
          timestamp: 1704470400000,
        },
      ]),
      intermediateEntries: computed(() => [
        {
          id: '3',
          playerName: 'Charlie',
          score: 250,
          difficulty: 'intermediate' as const,
          timestamp: 1704470400000,
        },
      ]),
      hardEntries: computed(() => []),
      expertEntries: computed(() => []),
      leaderboardEntries: ref(new Map()),
      addEntry: vi.fn(),
      loadLeaderboard: vi.fn(),
    });

    const wrapper = mount(GameLeaderboard);
    expect(wrapper.html()).toMatchSnapshot();
  });
});
