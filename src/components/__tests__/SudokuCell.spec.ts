import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SudokuCell, { type SudokuCellProps } from '../SudokuCell.vue';

describe('SudokuCell', () => {
  const setup = (props: Partial<SudokuCellProps> = {}) => {
    const defaultProps: SudokuCellProps = { value: null, locked: false, row: 0, col: 0 };

    return mount(SudokuCell, { props: { ...defaultProps, ...props } });
  };

  it('should render a value when provided and is not empty', () => {
    const wrapper = setup({ value: 5, row: 0, col: 1 });

    expect(wrapper.text()).toContain('5');
    expect(wrapper.classes()).not.toContain('empty');
    expect(wrapper.classes()).not.toContain('locked');
    expect(wrapper.attributes('aria-readonly')).toBe('false');
    expect(wrapper.attributes('data-row')).toBe('0');
    expect(wrapper.attributes('data-col')).toBe('1');
    expect(wrapper.attributes('data-testid')).toBe('cell-0-1');
  });

  it('should render empty state when value is null', () => {
    const wrapper = setup({ value: null, row: 2, col: 3 });

    expect(wrapper.text()).toBe('');
    expect(wrapper.classes()).toContain('empty');
    expect(wrapper.classes()).not.toContain('locked');
    expect(wrapper.attributes('data-row')).toBe('2');
    expect(wrapper.attributes('data-col')).toBe('3');
    expect(wrapper.attributes('data-testid')).toBe('cell-2-3');
  });

  it('should render locked style and aria attribute when locked', () => {
    const wrapper = setup({ value: 8, locked: true, row: 4, col: 5 });

    expect(wrapper.classes()).toContain('locked');
    expect(wrapper.attributes('aria-readonly')).toBe('true');
    expect(wrapper.text()).toContain('8');
    expect(wrapper.attributes('data-testid')).toBe('cell-4-5');
  });

  it('should emit select when clicked and not locked', async () => {
    const wrapper = setup({ value: 7, locked: false, row: 1, col: 2 });

    await wrapper.trigger('click');

    const emitted = wrapper.emitted('select');
    expect(emitted?.[0]?.[0]).toEqual({ row: 1, col: 2 });
  });

  it('should not emit select when locked', async () => {
    const wrapper = setup({ value: 9, locked: true, row: 3, col: 4 });

    await wrapper.trigger('click');

    expect(wrapper.emitted('select')).toBeUndefined();
  });

  it('should apply "selected" class when selected is true', () => {
    const wrapper = setup({ value: null, row: 6, col: 7, selected: true });

    expect(wrapper.classes()).toContain('selected');
    expect(wrapper.attributes('data-testid')).toBe('cell-6-7');
  });

  it('should apply "error" class when error prop is true', () => {
    const wrapper = setup({ value: 2, row: 1, col: 1, error: true });

    expect(wrapper.classes()).toContain('error');
    expect(wrapper.text()).toContain('2');
  });
});
