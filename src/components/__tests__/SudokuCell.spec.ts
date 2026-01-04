import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import SudokuCell, { type SudokuCellProps } from '../SudokuCell.vue';

describe('SudokuCell', () => {
  const setup = (props: Partial<SudokuCellProps> = {}) => {
    const defaultProps: SudokuCellProps = { value: null, locked: false, row: 0, col: 0 };

    return mount(SudokuCell, { props: { ...defaultProps, ...props } });
  };

  it('renders a value when provided and is not empty', () => {
    const wrapper = setup({ value: 5, row: 0, col: 1 });

    expect(wrapper.text()).toContain('5');
    expect(wrapper.classes()).not.toContain('empty');
    expect(wrapper.classes()).not.toContain('locked');
    expect(wrapper.attributes('aria-readonly')).toBe('false');
    expect(wrapper.attributes('data-row')).toBe('0');
    expect(wrapper.attributes('data-col')).toBe('1');
  });

  it('renders empty state when value is null', () => {
    const wrapper = setup({ value: null, row: 2, col: 3 });

    expect(wrapper.text()).toBe('');
    expect(wrapper.classes()).toContain('empty');
    expect(wrapper.classes()).not.toContain('locked');
    expect(wrapper.attributes('data-row')).toBe('2');
    expect(wrapper.attributes('data-col')).toBe('3');
  });

  it('renders locked style and aria attribute when locked', () => {
    const wrapper = setup({ value: 8, locked: true, row: 4, col: 5 });

    expect(wrapper.classes()).toContain('locked');
    expect(wrapper.attributes('aria-readonly')).toBe('true');
    expect(wrapper.text()).toContain('8');
  });
});
