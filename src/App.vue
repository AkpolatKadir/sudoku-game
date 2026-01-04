<template>
  <main class="sudoku-app">
    <div class="game-container">
      <SudokuGrid :grid="game.grid" :selected="game.selected" @select="game.selectCell" />

      <Score :score="game.score" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useSudokuGame } from '@/composables/useSudokuGame';
import SudokuGrid from '@/components/SudokuGrid.vue';
import Score from '@/components/Score.vue';
import { onMounted, onUnmounted } from 'vue';

const game = useSudokuGame();

function handleKeydown(e: KeyboardEvent) {
  const key = e.key;
  if (key >= '1' && key <= '9') {
    game.setValue(Number(key));
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<style scoped>
.sudoku-app {
  padding: 16px;
}

.game-container {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
</style>
