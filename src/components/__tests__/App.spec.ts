import { DOMWrapper, mount } from '@vue/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ref, computed } from 'vue';
import App from '@/App.vue';
import { mockGrid as initialMockGrid } from '@/domain/sudoku/mocks/sudoku-grid';
import { createEmptyGrid } from '@/domain/sudoku/utils';
import { BOARD_SIZE } from '@/domain/sudoku/constants';
import type { CellCoordinates } from '@/domain/sudoku';

const mockConflicts = ref<CellCoordinates[]>([]);
const mockIsComplete = ref(false);
const mockScore = ref(0);
let mockFinalScore = computed(() => mockScore.value);
const mockGrid = ref(initialMockGrid);
const mockSelected = ref({ row: 0, col: 0 });
const mockElapsedSeconds = ref(0);
const mockHintsUsed = ref(0);
const mockSetValue = vi.fn();
const mockSelectCell = vi.fn();
const mockNewGame = vi.fn();
const mockGetHint = vi.fn();

vi.mock('@/composables/useSudokuGame', () => {
  return {
    useSudokuGame: () => {
      const flashingCell = ref(null);
      const difficulty = ref('beginner');

      return {
        grid: mockGrid,
        selected: mockSelected,
        score: mockScore,
        difficulty,
        flashingCell,
        conflicts: computed(() => mockConflicts.value),
        finalScore: mockFinalScore,
        elapsedSeconds: mockElapsedSeconds,
        hintsUsed: mockHintsUsed,
        setValue: mockSetValue,
        selectCell: mockSelectCell,
        isComplete: mockIsComplete,
        newGame: mockNewGame,
        getHint: mockGetHint,
      };
    },
  };
});

function setupMockHandlers() {
  mockSetValue.mockImplementation((v: number) => {
    const s = mockSelected.value;
    mockGrid.value[s.row][s.col].value = v;
  });
  mockSelectCell.mockImplementation((coords: { row: number; col: number }) => {
    mockSelected.value = coords;
  });
}

describe('App keyboard input', () => {
  beforeEach(() => {
    mockConflicts.value = [];
    mockIsComplete.value = false;
    mockScore.value = 0;
    mockGrid.value = JSON.parse(JSON.stringify(initialMockGrid));
    mockSelected.value = { row: 0, col: 0 };
    mockHintsUsed.value = 0;
    mockSetValue.mockClear();
    mockGetHint.mockClear();
    setupMockHandlers();
  });

  it('should set the selected cell when pressing a number key', async () => {
    const wrapper = mount(App);

    const ev = new KeyboardEvent('keydown', { key: '5' });
    window.dispatchEvent(ev);
    await wrapper.vm.$nextTick();

    const cell = wrapper.find('[data-testid="cell-0-0"]');
    expect(cell.text()).toContain('5');
  });

  it('should display the score next to the grid', () => {
    const wrapper = mount(App);
    expect(wrapper.text()).toContain('Score');
    expect(wrapper.text()).toContain('0');
  });

  it('should show conflicts when provided', async () => {
    mockConflicts.value = [
      { row: 1, col: 2 },
      { row: 3, col: 4 },
    ];

    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    const conflictCell1 = wrapper.find('[data-testid="cell-1-2"]');
    const conflictCell2 = wrapper.find('[data-testid="cell-3-4"]');
    const nonConflictCell = wrapper.find('[data-testid="cell-0-0"]');

    expect(conflictCell1.classes()).toContain('error');
    expect(conflictCell2.classes()).toContain('error');
    expect(nonConflictCell.classes()).not.toContain('error');
  });

  it('should not accept non-numeric keys', async () => {
    const wrapper = mount(App);

    const ev = new KeyboardEvent('keydown', { key: 'a' });
    window.dispatchEvent(ev);
    await wrapper.vm.$nextTick();

    const cell = wrapper.find('[data-testid="cell-0-0"]');
    expect(cell.text()).not.toContain('a');
  });

  it('should display final score when game is complete', async () => {
    mockIsComplete.value = true;
    mockScore.value = 100;
    mockFinalScore = computed(() => 250);

    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Final Score');
    expect(wrapper.text()).toContain('250');
  });

  it('should hide final score when game is incomplete', () => {
    mockIsComplete.value = false;

    const wrapper = mount(App);

    expect(wrapper.text()).not.toContain('Final Score');
    expect(wrapper.find('.final-score').exists()).toBe(false);
  });

  it('should ignore special keys', async () => {
    const wrapper = mount(App);

    const specialKeys = ['Enter', 'Escape', 'ArrowUp', 'ArrowDown', 'Tab', 'Shift'];

    for (const key of specialKeys) {
      const ev = new KeyboardEvent('keydown', { key });
      window.dispatchEvent(ev);
      await wrapper.vm.$nextTick();
    }

    const cell = wrapper.find('[data-testid="cell-0-0"]');
    expect(cell.text()).not.toContain('Enter');
    expect(cell.text()).not.toContain('Escape');
  });
});

describe('App component rendering', () => {
  beforeEach(() => {
    mockConflicts.value = [];
  });

  it('should match snapshot', () => {
    const wrapper = mount(App);
    expect(wrapper.html()).toMatchSnapshot();
  });

  it('should not display flashing cell class initially', async () => {
    const wrapper = mount(App);

    const cells = wrapper.findAll('[data-testid^="cell-"]');
    cells.forEach((cell) => {
      expect(cell.classes()).not.toContain('correct-flash');
    });
  });

  it('should display error styling on conflicting cells', async () => {
    mockConflicts.value = [{ row: 1, col: 1 }];

    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    const conflictCell = wrapper.find('[data-testid="cell-1-1"]');
    expect(conflictCell.classes()).toContain('error');
  });

  it('should render all 9 digit buttons', () => {
    const wrapper = mount(App);

    for (let i = 1; i <= BOARD_SIZE; i++) {
      const digitButton = wrapper.find(`[data-testid="digit-button-${i}"]`);
      expect(digitButton.exists()).toBe(true);
      expect(digitButton.text()).toBe(String(i));
    }
  });

  it('should disable digit button when all 9 occurrences are used', async () => {
    const testGrid = createEmptyGrid();

    // Add exactly 9 occurrences of digit 5
    for (let i = 0; i < BOARD_SIZE; i++) {
      testGrid[0][i].value = 5;
      testGrid[0][i].error = false;
    }

    mockGrid.value = testGrid;

    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    const digit5Button = wrapper.find('[data-testid="digit-button-5"]');
    expect(digit5Button.element.hasAttribute('disabled')).toBe(true);
  });

  it('should enable digit button when fewer than 9 occurrences are used', async () => {
    const testGrid = createEmptyGrid();

    for (let i = 0; i < BOARD_SIZE - 1; i++) {
      testGrid[0][i].value = 3;
      testGrid[0][i].error = false;
    }
    mockGrid.value = testGrid;

    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    const digit3Button = wrapper.find('[data-testid="digit-button-3"]');
    expect(digit3Button.element.hasAttribute('disabled')).toBe(false);
  });
});

describe('App event handling', () => {
  beforeEach(() => {
    mockScore.value = 0;
    mockGrid.value = JSON.parse(JSON.stringify(initialMockGrid));
    mockSelected.value = { row: 0, col: 0 };
    mockHintsUsed.value = 0;
    mockSetValue.mockClear();
    mockSelectCell.mockClear();
    mockNewGame.mockClear();
    mockGetHint.mockClear();
    setupMockHandlers();
    mockNewGame.mockImplementation(() => {
      mockScore.value = 0;
    });
  });

  it('should update selected cell styling when clicking on a cell', async () => {
    const wrapper = mount(App);

    let initialCell = wrapper.find('[data-testid="cell-0-0"]');
    expect(initialCell.classes()).toContain('selected');

    const cell = wrapper.find('[data-testid="cell-2-3"]');
    await cell.trigger('click');
    await wrapper.vm.$nextTick();

    const selectedCell = wrapper.find('[data-testid="cell-2-3"]');
    expect(selectedCell.classes()).toContain('selected');

    initialCell = wrapper.find('[data-testid="cell-0-0"]');
    expect(initialCell.classes()).not.toContain('selected');
  });

  it('should update cell value when clicking on a digit button', async () => {
    const wrapper = mount(App);

    let cell = wrapper.find('[data-testid="cell-0-0"]');
    const initialText = cell.text();
    expect(initialText).not.toContain('7');

    const digitButton = wrapper.find('[data-testid="digit-button-7"]');
    await digitButton.trigger('click');
    await wrapper.vm.$nextTick();

    cell = wrapper.find('[data-testid="cell-0-0"]');
    expect(cell.text()).toContain('7');
  });

  it('should reset game state when clicking the new game button', async () => {
    mockScore.value = 150;
    const wrapper = mount(App);

    expect(wrapper.text()).toContain('150');

    const newGameButton = wrapper.find('[data-testid="new-game-button"]');
    await newGameButton.trigger('click');
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('Score');
    expect(wrapper.text()).toContain('0');
  });

  it('should update difficulty when user selects another option', async () => {
    const wrapper = mount(App);

    const difficultySelect: DOMWrapper<HTMLSelectElement> = wrapper.find(
      '[data-testid="difficulty-select"]',
    );

    expect(difficultySelect.element.value).toBe('beginner');

    await difficultySelect.setValue('intermediate');
    await wrapper.vm.$nextTick();

    expect(difficultySelect.element.value).toBe('intermediate');
  });
});

describe('App lifecycle', () => {
  it('should add keydown event listener on mount', () => {
    const addEventListenerSpy = vi.spyOn(window, 'addEventListener');

    mount(App);

    expect(addEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function));

    addEventListenerSpy.mockRestore();
  });

  it('should remove keydown event listener on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');

    const wrapper = mount(App);
    wrapper.unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function));

    removeEventListenerSpy.mockRestore();
  });

  it('should display timer that updates on load', async () => {
    mockElapsedSeconds.value = 0;
    const wrapper = mount(App);

    expect(wrapper.text()).toContain('00:00:00');

    mockElapsedSeconds.value = 5;
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('00:00:05');

    mockElapsedSeconds.value = 125;
    await wrapper.vm.$nextTick();

    expect(wrapper.text()).toContain('00:02:05');
  });
});

describe('App hint system', () => {
  beforeEach(() => {
    mockConflicts.value = [];
    mockIsComplete.value = false;
    mockScore.value = 0;
    mockGrid.value = JSON.parse(JSON.stringify(initialMockGrid));
    mockSelected.value = { row: 0, col: 0 };
    mockHintsUsed.value = 0;
    mockGetHint.mockClear();
    mockGetHint.mockImplementation(() => {
      mockHintsUsed.value++;
    });
  });

  it('should render the hint button', () => {
    const wrapper = mount(App);
    const hintButton = wrapper.find('.hint-button');

    expect(hintButton.text()).toContain('Get Hint');
  });

  it('should call getHint when hint button is clicked', async () => {
    const wrapper = mount(App);
    const hintButton = wrapper.find('.hint-button');

    await hintButton.trigger('click');

    expect(mockGetHint).toHaveBeenCalledTimes(1);
  });

  it('should not display hint count when no hints have been used', () => {
    mockHintsUsed.value = 0;
    const wrapper = mount(App);

    const hintButton = wrapper.find('.hint-button');
    expect(hintButton.text()).toContain('Get Hint');
    expect(hintButton.text()).not.toContain('(');
  });

  it('should display hint count when hints have been used', async () => {
    mockHintsUsed.value = 3;
    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    const hintButton = wrapper.find('.hint-button');
    expect(hintButton.text()).toContain('(3)');
  });

  it('should update hint count after clicking hint button', async () => {
    const wrapper = mount(App);
    const hintButton = wrapper.find('.hint-button');

    expect(hintButton.text()).not.toContain('(');

    await hintButton.trigger('click');
    await wrapper.vm.$nextTick();

    expect(hintButton.text()).toContain('(1)');

    await hintButton.trigger('click');
    await wrapper.vm.$nextTick();

    expect(hintButton.text()).toContain('(2)');
  });

  it('should disable hint button when game is complete', async () => {
    mockIsComplete.value = true;
    const wrapper = mount(App);
    await wrapper.vm.$nextTick();

    const hintButton = wrapper.find('.hint-button');
    expect(hintButton.element.hasAttribute('disabled')).toBe(true);
  });

  it('should enable hint button when game is not complete', () => {
    mockIsComplete.value = false;
    const wrapper = mount(App);

    const hintButton = wrapper.find('.hint-button');
    expect(hintButton.element.hasAttribute('disabled')).toBe(false);
  });
});
