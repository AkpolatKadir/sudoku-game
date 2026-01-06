<template>
  <div class="timer">
    <span class="timer-label">Time</span>
    <span class="timer-value">{{ formattedTime }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed, isRef, type Ref, ref } from 'vue';

export type TimerProps = {
  elapsedSeconds: number | Ref<number>;
};

const props = defineProps<TimerProps>();
const elapsedRef = isRef(props.elapsedSeconds)
  ? (props.elapsedSeconds as Ref<number>)
  : ref(props.elapsedSeconds as number);

const formattedTime = computed(() => {
  const totalSeconds = elapsedRef.value;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
});
</script>

<style scoped>
.timer {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.timer-label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--spacing-xs);
}

.timer-value {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  font-family: monospace;
}
</style>
