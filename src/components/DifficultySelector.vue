<template>
  <div class="difficulty-selector">
    <label for="difficulty">Difficulty:</label>
    <select
      id="difficulty"
      data-testid="difficulty-select"
      :value="modelValue"
      @change="handleChange"
    >
      <option value="beginner">Beginner</option>
      <option value="intermediate">Intermediate</option>
      <option value="hard">Hard</option>
      <option value="expert">Expert</option>
    </select>

    <button data-testid="new-game-button" @click="$emit('new-game')">New Game</button>
  </div>
</template>

<script setup lang="ts">
import type { Difficulty } from '@/domain/sudoku/types';

defineProps<{
  modelValue: Difficulty;
}>();

const emit = defineEmits<{
  'update:modelValue': [difficulty: Difficulty];
  'new-game': [];
}>();

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value as Difficulty);
}
</script>

<style scoped>
.difficulty-selector {
  display: flex;
  gap: var(--spacing-sm);
  align-items: center;
  padding: var(--spacing-md);
  border: var(--border-width-thin) solid var(--color-selector-border);
  border-radius: var(--border-radius-sm);
  background: var(--color-selector-bg);
}

label {
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

select {
  padding: var(--spacing-xs) var(--spacing-sm);
  border: var(--border-width-thin) solid var(--color-selector-input-border);
  border-radius: var(--border-radius-sm);
  background: var(--color-selector-input-bg);
  color: var(--color-text-primary);
  cursor: pointer;
  font-size: var(--font-size-sm);
}

select:hover {
  border-color: var(--color-selector-input-border-hover);
}

button {
  padding: var(--spacing-xs) var(--spacing-md);
  background: var(--color-btn-success-bg);
  color: var(--color-btn-text);
  border: none;
  border-radius: var(--border-radius-sm);
  cursor: pointer;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
  transition: background-color 0.2s;
}

button:hover {
  background: var(--color-btn-success-hover);
}

button:active {
  background: var(--color-btn-success-active);
}
</style>
