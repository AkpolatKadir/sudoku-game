import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import App from '@/App.vue';

vi.mock('@/composables/useSudokuGame', () => {
  const { ref } = require('vue');
  return {
    useSudokuGame: () => {
      const grid = ref(
        Array.from({ length: 9 }, () =>
          Array.from({ length: 9 }, () => ({ value: null, locked: false })),
        ),
      );
      const selected = ref({ row: 0, col: 0 });
      const setValue = vi.fn((v: number) => {
        const s = selected.value as any;
        grid.value[s.row][s.col].value = v;
      });

      return {
        grid,
        selected,
        score: ref(0),
        setValue,
        selectCell: vi.fn(),
        isComplete: ref(false),
        reset: vi.fn(),
        newGame: vi.fn(),
      };
    },
  };
});

describe('App keyboard input', () => {
  it('sets the selected cell when pressing a number key', async () => {
    const wrapper = mount(App);

    const ev = new KeyboardEvent('keydown', { key: '5' });
    window.dispatchEvent(ev);
    await wrapper.vm.$nextTick();

    const cell = wrapper.find('[data-testid="cell-0-0"]');
    expect(cell.text()).toContain('5');
  });

  it('displays the score next to the grid', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Score');
    expect(wrapper.text()).toContain('0');
  });
});
