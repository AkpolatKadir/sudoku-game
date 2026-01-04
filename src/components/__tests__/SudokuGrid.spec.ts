import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SudokuGrid, { type SudokuGridProps } from '../SudokuGrid.vue';
import type { Grid } from '@/domain/sudoku/types';

function makeEmptyGrid(): Grid {
  return Array.from({ length: 9 }, (_, r) =>
    Array.from({ length: 9 }, (_, c) => ({ value: null as number | null, locked: false })),
  ) as Grid;
}

describe('SudokuGrid', () => {
  const setup = (props: Partial<SudokuGridProps> = {}) => {
    const defaultProps: SudokuGridProps = { grid: makeEmptyGrid(), selected: undefined };

    return mount(SudokuGrid, { props: { ...defaultProps, ...props } });
  };

  it('passes selected prop to the appropriate cell', () => {
    const selected = { row: 2, col: 4 };

    const wrapper = setup({ selected });

    const target = wrapper.find('[data-testid="cell-2-4"]');
    expect(target.exists()).toBe(true);
    expect(target.classes()).toContain('selected');
  });

  it('emits select when a child cell emits select', async () => {
    const wrapper = setup();

    const target = wrapper.find('[data-testid="cell-5-6"]');

    await target.trigger('click');

    const emitted = wrapper.emitted('select');
    expect(emitted?.[0]?.[0]).toEqual({ row: 5, col: 6 });
  });

  it('only the exact selected cell has selected prop true', () => {
    const selected = { row: 1, col: 1 };

    const wrapper = setup({ selected });

    const target = wrapper.find('[data-testid="cell-1-1"]');
    expect(target.exists()).toBe(true);
    expect(target.classes()).toContain('selected');

    const other = wrapper.find('[data-testid="cell-2-2"]');
    expect(other.exists()).toBe(true);
    expect(other.classes()).not.toContain('selected');
  });
});
