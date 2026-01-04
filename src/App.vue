<template>
  <main class="sudoku-app">
    <div class="game-container">
      <SudokuGrid :grid="game.grid" :selected="game.selected" @select="game.selectCell" />

      <div class="game-info">
        <Score :score="game.score" />
        <Timer :elapsed-seconds="game.elapsedSeconds" />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useSudokuGame } from '@/composables/useSudokuGame';
import SudokuGrid from '@/components/SudokuGrid.vue';
import Score from '@/components/Score.vue';
import Timer from '@/components/Timer.vue';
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

.game-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
