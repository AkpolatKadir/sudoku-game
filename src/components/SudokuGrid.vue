<template>
  <div class="sudoku-grid" role="grid" aria-label="Sudoku board">
    <div
      v-for="(row, rIndex) in grid"
      :key="rIndex"
      class="sudoku-row"
      role="row"
    >
      <div
        v-for="(cell, cIndex) in row"
        :key="cIndex"
        class="sudoku-cell"
        :class="{
          locked: cell.locked,
          empty: cell.value === null,
        }"
        :data-row="rIndex"
        :data-col="cIndex"
        role="gridcell"
        :aria-selected="false"
        :aria-readonly="cell.locked"
      >
        <span v-if="cell.value !== null">{{ cell.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Grid } from '@/domain/sudoku'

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
.sudoku-cell {
  box-sizing: border-box;
  width: 40px;
  height: 40px;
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

.sudoku-row:nth-child(3n) .sudoku-cell {
  border-bottom: 2px solid var(--color-text-secondary);
}
.sudoku-row .sudoku-cell:nth-child(3n) {
  border-right: 2px solid var(--color-text-secondary);
}

@media (max-width: 420px) {
  .sudoku-row {
    grid-template-columns: repeat(9, 32px);
  }
  .sudoku-cell { width: 32px; height: 32px; font-size: 0.9rem; }
}
</style>
