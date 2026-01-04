<template>
  <div
    class="sudoku-cell"
    :class="{ locked: locked, empty: value === null }"
    :data-row="row"
    :data-col="col"
    role="gridcell"
    :aria-readonly="locked"
  >
    <span v-if="value !== null">{{ value }}</span>
  </div>
</template>

<script setup lang="ts">
import type { Cell } from '@/domain/sudoku/types'

export type SudokuCellProps = {
  value: Cell['value']
  locked: Cell['locked']
  row: number
  col: number
}

const props = defineProps<SudokuCellProps>()
</script>

<style scoped>
.sudoku-cell {
  --size : 2.5rem;

  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  border: 1px solid var(--color-text-secondary);
  background: var(--color-bg-secondary);
  user-select: none;
}

.sudoku-cell.empty {
  background: var(--color-bg-primary);
}

.sudoku-cell.locked {
  font-weight: 700;
  color: var(--color-text-primary);
  background: var(--color-cell-locked);
}

@media (max-width: 420px) {
  .sudoku-cell {  
    --size : 2rem;
    font-size: 0.9rem;
 }
}
</style>