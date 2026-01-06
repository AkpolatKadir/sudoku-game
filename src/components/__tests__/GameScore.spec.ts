import { mount } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ref, nextTick } from 'vue';
import GameScore from '../GameScore.vue';

describe('GameScore.vue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should render the score and flash on change', async () => {
    const score = ref(0);
    const wrapper = mount(GameScore, { props: { score } });

    expect(wrapper.text()).toContain('0');

    // increase score -> should get score-up class
    score.value = 5;
    await nextTick();

    const value = wrapper.find('.score-value');
    expect(value.classes()).toContain('score-up');

    // advance timers to clear the class
    vi.advanceTimersByTime(600);
    await nextTick();
    expect(value.classes()).not.toContain('score-up');

    // decrease score -> should get score-down class
    score.value = 3;
    await nextTick();
    expect(value.classes()).toContain('score-down');

    vi.advanceTimersByTime(600);
    await nextTick();
    expect(value.classes()).not.toContain('score-down');
  });
});
