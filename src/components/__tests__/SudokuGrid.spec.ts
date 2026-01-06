import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SudokuGrid, { type SudokuGridProps } from '../SudokuGrid.vue';
import { mockGrid } from '@/domain/sudoku/mocks/sudoku-grid';

describe('SudokuGrid', () => {
  const setup = (props: Partial<SudokuGridProps> = {}) => {
    const defaultProps: SudokuGridProps = { grid: mockGrid, selected: undefined };

    return mount(SudokuGrid, { props: { ...defaultProps, ...props } });
  };

  it('should pass selected prop to the appropriate cell', () => {
    const selected = { row: 2, col: 4 };

    const wrapper = setup({ selected });

    const target = wrapper.find('[data-testid="cell-2-4"]');
    expect(target.exists()).toBe(true);
    expect(target.classes()).toContain('selected');
  });

  it('should emit select when a child cell emits select', async () => {
    const wrapper = setup();

    const target = wrapper.find('[data-testid="cell-5-6"]');

    await target.trigger('click');

    const emitted = wrapper.emitted('select');
    expect(emitted?.[0]?.[0]).toEqual({ row: 5, col: 6 });
  });

  it('should only have selected prop true for the exact selected cell', () => {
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
