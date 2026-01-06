<template>
  <div class="sudoku-grid" role="grid" aria-label="Sudoku board">
    <div v-for="(row, rIndex) in props.grid" :key="rIndex" class="sudoku-row" role="row">
      <SudokuCell
        v-for="(cell, cIndex) in row"
        :key="cIndex"
        :value="cell.value"
        :locked="cell.locked"
        :error="cell.error || props.conflicts?.some((c) => c.row === rIndex && c.col === cIndex)"
        :row="rIndex"
        :col="cIndex"
        :selected="props.selected && props.selected.row === rIndex && props.selected.col === cIndex"
        :correct-flash="
          props.flashingCell &&
          props.flashingCell.row === rIndex &&
          props.flashingCell.col === cIndex
        "
        @select="(coords) => emit('select', coords)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Grid, CellCoordinates } from '@/domain/sudoku';
import SudokuCell from './SudokuCell.vue';

export type SudokuGridProps = {
  grid: Grid;
  selected?: CellCoordinates | null;
  flashingCell?: CellCoordinates | null;
  conflicts?: CellCoordinates[];
};
const props = defineProps<SudokuGridProps>();
const emit = defineEmits<{
  (e: 'select', coords: CellCoordinates): void;
}>();
</script>

<style scoped>
.sudoku-grid {
  display: inline-block;
  border: var(--border-width-medium) solid var(--color-grid-border);
  padding: var(--spacing-sm);
  background: var(--color-grid-bg);
}

.sudoku-row {
  display: grid;
  grid-template-columns: repeat(9, var(--cell-size));
}

.sudoku-row:nth-child(3n) :deep(.sudoku-cell) {
  border-bottom: var(--border-width-medium) solid var(--color-grid-block-separator);
}

.sudoku-row :deep(.sudoku-cell:nth-child(3n)) {
  border-right: var(--border-width-medium) solid var(--color-grid-block-separator);
}

@media (max-width: 420px) {
  .sudoku-row {
    grid-template-columns: repeat(9, var(--cell-size-mobile));
  }
}
</style>
