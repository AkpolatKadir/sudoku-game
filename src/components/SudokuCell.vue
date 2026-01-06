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
    tabindex="0"
    @click="emitSelect"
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
  --size: 2.5rem;

  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  border: 1px solid var(--color-text-secondary);
  background: var(--color-bg-primary);
  user-select: none;
}

.sudoku-cell.locked {
  font-weight: bold;
  color: var(--color-text-primary);
  background: var(--color-cell-locked);
}

.sudoku-cell.selected {
  border: 2px solid var(--color-primary, #2b8aef);
  background: rgba(43, 138, 239, 0.08);
}

.sudoku-cell.error {
  background: rgba(248, 113, 113, 0.12);
  border-color: rgba(248, 113, 113, 0.45);
}

.sudoku-cell.correct-flash {
  animation: flash-green 0.6s ease-in-out;
}

@keyframes flash-green {
  0% {
    background: rgba(16, 185, 129, 0.5);
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
  }
  50% {
    background: rgba(16, 185, 129, 0.3);
    box-shadow: 0 0 12px rgba(16, 185, 129, 0.4);
  }
  100% {
    background: var(--color-bg-primary);
    box-shadow: none;
  }
}

@media (max-width: 420px) {
  .sudoku-cell {
    --size: 2rem;
    font-size: 0.9rem;
  }
}
</style>
