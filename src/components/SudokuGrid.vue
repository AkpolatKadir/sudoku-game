<template>
  <div class="sudoku-grid" role="grid" aria-label="Sudoku board">
    <div
      v-for="(row, rIndex) in grid"
      :key="rIndex"
      class="sudoku-row"
      role="row"
    >
      <SudokuCell
        v-for="(cell, cIndex) in row"
        :key="cIndex"
        :value="cell.value"
        :locked="cell.locked"
        :row="rIndex"
        :col="cIndex"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Grid } from '@/domain/sudoku'
import SudokuCell from './SudokuCell.vue'

const props = defineProps<{ grid: Grid }>()
const { grid } = props
</script>

<style scoped>
.sudoku-grid {
  display: inline-block;
  border: 2px solid var(--color-text-secondary);
  padding: 6px;
  background: var(--color-bg-secondary);
}
.sudoku-row {
  display: grid;
  grid-template-columns: repeat(9, 40px);
}
.sudoku-row:nth-child(3n) :deep(.sudoku-cell) {
  border-bottom: 2px solid var(--color-text-secondary);
}
.sudoku-row :deep(.sudoku-cell:nth-child(3n)) {
  border-right: 2px solid var(--color-text-secondary);
}

@media (max-width: 420px) {
  .sudoku-row {
    grid-template-columns: repeat(9, 32px);
  }
}
</style>
