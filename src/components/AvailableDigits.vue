<template>
  <div class="available-digits">
    <button
      v-for="digit in digits"
      :key="digit"
      class="digit-button"
      :data-testid="`digit-button-${digit}`"
      @click="emit('select', digit)"
      :disabled="!isDigitAvailable(digit)"
      :aria-label="`Select digit ${digit}`"
    >
      {{ digit }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Grid, Cell } from '@/domain/sudoku';
import { BOARD_SIZE } from '@/domain/sudoku/constants';
import { computed } from 'vue';

export type AvailableDigitsProps = {
  grid: Grid;
};

const props = defineProps<AvailableDigitsProps>();
const emit = defineEmits<{
  (e: 'select', digit: number): void;
}>();

const digits = Array.from({ length: BOARD_SIZE }, (_, i) => i + 1);
const flatGrid = computed(() => props.grid.flat());

function isDigitAvailable(digit: number): boolean {
  const totalOccurrences = flatGrid.value.filter(
    (cell: Cell) => cell.value === digit && !cell.isWrong,
  );

  return !(totalOccurrences.length === BOARD_SIZE);
}
</script>

<style scoped>
.available-digits {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.digit-button {
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--color-text-secondary);
  border-radius: 4px;
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.digit-button:hover:not(:disabled) {
  background: var(--color-text-secondary);
  color: var(--color-bg-secondary);
  transform: scale(1.05);
}

.digit-button:active:not(:disabled) {
  transform: scale(0.95);
}

.digit-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 420px) {
  .digit-button {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }

  .available-digits {
    gap: 6px;
  }
}
</style>
