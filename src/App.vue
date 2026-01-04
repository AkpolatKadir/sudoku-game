<script setup lang="ts">
import { useSudokuGame } from '@/composables/useSudokuGame';
import SudokuGrid from '@/components/SudokuGrid.vue';

const game = useSudokuGame();
</script>

<template>
  <main class="sudoku-app">
    <SudokuGrid
      :grid="game.grid"
      :selected="game.selected"
      @select="game.selectCell"
    />
  </main>
</template>
