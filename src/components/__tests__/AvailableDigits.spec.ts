import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AvailableDigits from '../AvailableDigits.vue';
import { mockGrid } from '@/domain/sudoku/mocks/sudoku-grid';
import type { Grid } from '@/domain/sudoku';
import { createEmptyGrid } from '@/domain/sudoku/utils';
import { BOARD_SIZE } from '@/domain/sudoku/constants';

describe('AvailableDigits', () => {
  const setup = (gridOverride?: Grid) => {
    const defaultGrid = mockGrid;

    return mount(AvailableDigits, {
      props: { grid: gridOverride || defaultGrid } as any,
    });
  };

  it('should match snapshot', () => {
    const wrapper = setup();
    expect(wrapper.html()).toMatchSnapshot();
  });

  it('should emit select event with correct digit when button is clicked', async () => {
    const wrapper = setup();
    const button = wrapper.find('[data-testid="digit-button-5"]');

    await button.trigger('click');

    const emitted = wrapper.emitted('select');
    expect(emitted).toBeTruthy();
    expect(emitted?.[0]?.[0]).toBe(5);
  });

  it('should emit correct digit for each button', async () => {
    const wrapper = setup();

    for (let digit = 1; digit <= 9; digit++) {
      const button = wrapper.find(`[data-testid="digit-button-${digit}"]`);
      await button.trigger('click');
    }

    const emitted = wrapper.emitted('select');
    expect(emitted).toHaveLength(9);

    emitted?.forEach((event, index) => {
      expect(event[0]).toBe(index + 1);
    });
  });

  it('should disable button when digit appears 9 times in grid', async () => {
    const emptyGrid: Grid = createEmptyGrid();

    emptyGrid[0] = emptyGrid[0].map((cell) => ({
      ...cell,
      value: 1,
    }));

    const wrapper = setup(emptyGrid);

    // Button for digit 1 should be disabled
    const button1 = wrapper.find('[data-testid="digit-button-1"]');
    expect(button1.attributes('disabled')).toBeDefined();

    // Other buttons should be enabled
    for (let digit = 2; digit <= BOARD_SIZE; digit++) {
      const button = wrapper.find(`[data-testid="digit-button-${digit}"]`);
      expect(button.attributes('disabled')).toBeUndefined();
    }
  });

  it('does not count error cells when determining digit availability', () => {
    const gridWithErrorDigits = mockGrid.map((row) =>
      row.map((cell) => ({
        ...cell,
        value: 1,
        error: true,
      })),
    );

    const wrapper = setup(gridWithErrorDigits);
    const button1 = wrapper.find('[data-testid="digit-button-1"]');

    expect(button1.attributes('disabled')).toBeUndefined();
  });
});
