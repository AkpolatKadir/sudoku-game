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
  gap: 8px;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--color-text-secondary);
  border-radius: 6px;
  background: var(--color-bg-secondary);
}

label {
  font-weight: 600;
  color: var(--color-text-primary);
}

select {
  padding: 6px 8px;
  border: 1px solid var(--color-text-secondary);
  border-radius: 4px;
  background: var(--color-background);
  color: var(--color-text-primary);
  cursor: pointer;
  font-size: 14px;
}

select:hover {
  border-color: var(--color-text-primary);
}

button {
  padding: 6px 16px;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.2s;
}

button:hover {
  background: #059669;
}

button:active {
  background: #047857;
}
</style>
