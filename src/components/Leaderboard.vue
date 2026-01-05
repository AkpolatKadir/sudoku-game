<template>
  <div class="leaderboard" data-testid="leaderboard">
    <h2 data-testid="leaderboard-heading">Leaderboard</h2>

    <div class="leaderboard-container">
      <div
        v-for="leader in leaderboardGrouped"
        :key="leader.key"
        class="difficulty-section"
        :data-testid="`difficulty-section-${leader.key}`"
      >
        <h3 :data-testid="`difficulty-heading-${leader.key}`">{{ leader.label }}</h3>
        <div class="entries">
          <div
            v-if="leader.entries.length === 0"
            class="no-entries"
            :data-testid="`no-entries-${leader.key}`"
          >
            No entries yet
          </div>
          <div
            v-for="(entry, index) in leader.entries"
            :key="entry.id"
            class="entry"
            :data-testid="`entry-${leader.key}-${index}`"
          >
            <span class="rank" :data-testid="`rank-${leader.key}-${index}`">{{ index + 1 }}.</span>
            <span class="name" :data-testid="`name-${leader.key}-${index}`">{{
              entry.playerName
            }}</span>
            <span class="score" :data-testid="`score-${leader.key}-${index}`">{{
              entry.score
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useLeaderboard } from '@/composables/useLeaderboard';

const { beginnerEntries, intermediateEntries, hardEntries, expertEntries } = useLeaderboard();

const leaderboardGrouped = computed(() => [
  { key: 'beginner', label: 'Beginner', entries: beginnerEntries.value },
  { key: 'intermediate', label: 'Intermediate', entries: intermediateEntries.value },
  { key: 'hard', label: 'Hard', entries: hardEntries.value },
  { key: 'expert', label: 'Expert', entries: expertEntries.value },
]);
</script>

<style scoped>
.leaderboard {
  background: var(--color-background-soft);
  border-radius: 8px;
  margin-left: 2rem;
}

.leaderboard h2 {
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
  color: var(--color-text);
  text-align: center;
}

.leaderboard-container {
  display: grid;
  gap: 1rem;
  padding-left: 2rem;
}

.difficulty-section h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  color: var(--color-text);
  text-transform: capitalize;
  border-bottom: 2px solid var(--color-border);
  padding-bottom: 0.5rem;
}

.entries {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.no-entries {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  padding: 1rem;
  text-align: center;
  background: var(--color-background);
  border-radius: 4px;
}

.entry {
  display: flex;
  align-items: center;
  background: var(--color-background);
  border-radius: 4px;
  transition: all 0.2s ease;
}

.entry:hover {
  background: var(--color-background-mute);
  border-left-color: var(--color-text);
}

.rank {
  font-weight: bold;
  color: var(--color-text-secondary);
  min-width: 2rem;
}

.name {
  flex: 1;
  margin: 0 1rem;
  color: var(--color-text);
  font-weight: 500;
}

.score {
  color: var(--color-text-secondary);
  font-weight: bold;
  min-width: 3rem;
  text-align: right;
}
</style>
