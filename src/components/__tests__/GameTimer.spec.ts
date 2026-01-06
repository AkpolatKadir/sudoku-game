import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { ref } from 'vue';
import GameTimer, { type TimerProps } from '../GameTimer.vue';

describe('GameTimer', () => {
  const setup = (props: Partial<TimerProps> = {}) => {
    const defaultProps: TimerProps = { elapsedSeconds: 0 };

    return mount(GameTimer, { props: { ...defaultProps, ...props } });
  };

  it('should format time as hh:mm:ss', () => {
    const wrapper = setup({ elapsedSeconds: 65 });

    expect(wrapper.text()).toContain('00:01:05');
  });

  it('should format time with hours', () => {
    const wrapper = setup({ elapsedSeconds: 3661 });

    expect(wrapper.text()).toContain('01:01:01');
  });

  it('should pad hours, minutes and seconds with zeros', () => {
    const wrapper = setup({ elapsedSeconds: 61 });

    expect(wrapper.text()).toContain('00:01:01');
  });

  it('should update display when elapsed seconds changes', async () => {
    const elapsedSeconds = ref(0);
    const wrapper = setup({ elapsedSeconds });

    expect(wrapper.text()).toContain('00:00:00');

    elapsedSeconds.value = 1800;
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('00:30:00');

    elapsedSeconds.value = 5400;
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('01:30:00');
  });
});
