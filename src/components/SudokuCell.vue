<template>
  <div
    class="sudoku-cell"
    :class="{
      locked: locked,
      empty: value === null,
      selected: selected,
      error: error,
      'correct-flash': correctFlash,
    }"
    :data-row="row"
    :data-col="col"
    :data-testid="`cell-${row}-${col}`"
    role="gridcell"
    :aria-readonly="locked"
    :tabindex="locked ? -1 : 0"
    @click="emitSelect"
    @focus="emitSelect"
    @keydown.enter.prevent="emitSelect"
    @keydown.space.prevent="emitSelect"
  >
    <span v-if="value !== null">{{ value }}</span>
  </div>
</template>

<script setup lang="ts">
import type { Cell } from '@/domain/sudoku/types';

export type SudokuCellProps = {
  value: Cell['value'];
  locked: Cell['locked'];
  error?: boolean;
  row: number;
  col: number;
  selected?: boolean | null;
  correctFlash?: boolean | null;
};

const props = defineProps<SudokuCellProps>();
const emit = defineEmits<{
  (e: 'select', coords: { row: number; col: number }): void;
}>();

function emitSelect() {
  if (props.locked) return;

  emit('select', { row: props.row, col: props.col });
}
</script>

<style scoped>
.sudoku-cell {
  --size: var(--cell-size);

  width: var(--size);
  height: var(--size);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-base);
  border: var(--border-width-thin) solid var(--color-cell);
  background: var(--color-cell-bg);
  user-select: none;
}

.sudoku-cell.locked {
  font-weight: var(--font-weight-bold);
  color: var(--color-cell-locked);
  background: var(--color-cell-locked-bg);
}

.sudoku-cell.selected {
  border: var(--border-width-medium) solid var(--color-cell-selected-border);
  background: var(--color-cell-selected-bg);
}

.sudoku-cell.error {
  background: var(--color-cell-error-bg);
  border-color: var(--color-cell-error-border);
}

.sudoku-cell.correct-flash {
  animation: flash-green 0.6s ease-in-out;
}

@keyframes flash-green {
  0% {
    background: var(--color-cell-flash-bg-start);
    box-shadow: 0 0 8px var(--color-cell-flash-shadow-start);
  }
  50% {
    background: var(--color-cell-flash-bg-mid);
    box-shadow: 0 0 12px var(--color-cell-flash-shadow-mid);
  }
  100% {
    background: var(--color-cell-bg);
    box-shadow: none;
  }
}

/* Breakpoint: var(--breakpoint-mobile) */
@media (max-width: 420px) {
  .sudoku-cell {
    --size: var(--cell-size-mobile);
    font-size: var(--font-size-sm);
  }
}
</style>
