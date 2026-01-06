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
  background: var(--color-leaderboard-bg);
  border-radius: var(--border-radius-lg);
  margin-left: var(--spacing-xl);
}

.leaderboard h2 {
  margin: 0 0 var(--spacing-lg) 0;
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  text-align: center;
}

.leaderboard-container {
  display: grid;
  gap: var(--spacing-md);
  padding: 0 var(--spacing-xl);
}

.difficulty-section h3 {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
  text-transform: capitalize;
  border-bottom: var(--border-width-medium) solid var(--color-leaderboard-border);
  padding-bottom: var(--spacing-sm);
}

.entries {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.no-entries {
  color: var(--color-leaderboard-no-entries);
  font-size: var(--font-size-sm);
  padding: var(--spacing-md);
  text-align: center;
  background: var(--color-leaderboard-entry-bg);
  border-radius: var(--border-radius-sm);
}

.entry {
  display: flex;
  align-items: center;
  background: var(--color-leaderboard-entry-bg);
  border-radius: var(--border-radius-sm);
  transition: all 0.2s ease;
}

.entry:hover {
  background: var(--color-leaderboard-entry-hover);
  border-left-color: var(--color-text-primary);
}

.rank {
  font-weight: var(--font-weight-bold);
  color: var(--color-text-secondary);
  min-width: var(--spacing-xl);
}

.name {
  flex: 1;
  margin: 0 var(--spacing-md);
  color: var(--color-text-primary);
  font-weight: var(--font-weight-medium);
}

.score {
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-bold);
  min-width: 3rem;
  text-align: right;
}
</style>
