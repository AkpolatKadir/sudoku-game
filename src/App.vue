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
        <button class="hint-button" @click="game.getHint" :disabled="game.isComplete.value">
          💡 Get Hint
          <span v-if="game.hintsUsed.value > 0" class="hint-count">
            ({{ game.hintsUsed.value }})
          </span>
        </button>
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
  padding: var(--spacing-lg);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
  gap: var(--spacing-lg);
}

.header h1 {
  margin: 0;
  font-size: var(--font-size-3xl);
  color: var(--color-text-primary);
}

.game-container {
  display: flex;
  gap: var(--spacing-lg);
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
  gap: var(--spacing-md);
}

.completion-status {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius-sm);
  font-weight: var(--font-weight-medium);
  text-align: center;
}

.status {
  display: block;
}

.status.complete {
  background-color: var(--color-status-complete-bg);
  color: var(--color-status-complete-text);
  border: var(--border-width-thin) solid var(--color-status-complete-border);
}

.status.incomplete {
  background-color: var(--color-status-incomplete-bg);
  color: var(--color-status-incomplete-text);
  border: var(--border-width-thin) solid var(--color-status-incomplete-border);
}

.final-score {
  padding: var(--spacing-md);
  border: var(--border-width-medium) solid var(--color-text-secondary);
  background: var(--color-bg-secondary);
  border-radius: var(--border-radius-md);
  text-align: center;
}

.final-score h4 {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
}

.final-score-value {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: #10b981;
}

.hint-button {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.hint-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.hint-button:active:not(:disabled) {
  transform: translateY(0);
}

.hint-button:disabled {
  background: #9ca3af;
  cursor: not-allowed;
  opacity: 0.6;
}

.hint-count {
  font-size: var(--font-size-sm);
  opacity: 0.9;
}
</style>
