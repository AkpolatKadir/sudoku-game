<template>
  <main class="sudoku-app">
    <div class="header">
      <h1>Sudoku Game</h1>
      <DifficultySelector v-model="game.difficulty.value" @new-game="handleNewGame" />
    </div>
    <div class="game-container">
      <div class="sudoku-section">
        <SudokuGrid
          :grid="game.grid.value"
          :selected="game.selected.value"
          :flashing-cell="game.flashingCell.value"
          :conflicts="game.conflicts.value"
          @select="game.selectCell"
        />
        <AvailableDigits :grid="game.grid.value" @select="game.setValue" />
      </div>

      <div class="game-info">
        <GameScore :score="game.score" />
        <GameTimer :elapsed-seconds="game.elapsedSeconds" />
        <div v-if="game.isComplete.value" class="final-score">
          <h4>Final Score</h4>
          <div class="final-score-value">{{ game.finalScore.value }}</div>
        </div>
      </div>

      <GameLeaderboard />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useSudokuGame } from '@/composables/useSudokuGame';
import SudokuGrid from '@/components/SudokuGrid.vue';
import GameScore from '@/components/GameScore.vue';
import GameTimer from '@/components/GameTimer.vue';
import AvailableDigits from '@/components/AvailableDigits.vue';
import GameLeaderboard from '@/components/GameLeaderboard.vue';
import DifficultySelector from '@/components/DifficultySelector.vue';
import { onMounted, onUnmounted } from 'vue';

const game = useSudokuGame();

function handleKeydown(e: KeyboardEvent) {
  const key = e.key;
  if (key >= '1' && key <= '9') {
    game.setValue(Number(key));
  }
}

function handleNewGame() {
  game.newGame();
}

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<style scoped>
.sudoku-app {
  padding: 16px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.header h1 {
  margin: 0;
  font-size: 32px;
  color: var(--color-text-primary);
}

.game-container {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.sudoku-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.game-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.completion-status {
  padding: 8px 12px;
  border-radius: 4px;
  font-weight: 600;
  text-align: center;
}

.status {
  display: block;
}

.status.complete {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.status.incomplete {
  background-color: #fff3cd;
  color: #856404;
  border: 1px solid #ffeaa7;
}

.final-score {
  padding: 12px;
  border: 2px solid var(--color-text-secondary);
  background: var(--color-bg-secondary);
  border-radius: 6px;
  text-align: center;
}

.final-score h4 {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: var(--color-text-primary);
}

.final-score-value {
  font-size: 28px;
  font-weight: 700;
  color: #10b981;
}
</style>
