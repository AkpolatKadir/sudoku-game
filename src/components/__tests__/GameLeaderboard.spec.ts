import { describe, it, expect, beforeEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { ref } from 'vue';
import GameLeaderboard from '../GameLeaderboard.vue';

vi.mock('@/composables/useLeaderboard', () => ({
  useLeaderboard: vi.fn(() => ({
    beginnerEntries: ref([]),
    intermediateEntries: ref([]),
    hardEntries: ref([]),
    expertEntries: ref([]),
    leaderboardEntries: new Map(),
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
      beginnerEntries: ref([
        {
          id: '1',
          playerName: 'Alice',
          score: 150,
          difficulty: 'beginner',
          timestamp: 1704470400000,
        },
        {
          id: '2',
          playerName: 'Bob',
          score: 100,
          difficulty: 'beginner',
          timestamp: 1704470400000,
        },
      ]),
      intermediateEntries: ref([
        {
          id: '3',
          playerName: 'Charlie',
          score: 250,
          difficulty: 'intermediate',
          timestamp: 1704470400000,
        },
      ]),
      hardEntries: ref([]),
      expertEntries: ref([]),
      leaderboardEntries: new Map(),
      addEntry: vi.fn(),
      loadLeaderboard: vi.fn(),
    });

    const wrapper = mount(GameLeaderboard);
    expect(wrapper.html()).toMatchSnapshot();
  });
});
