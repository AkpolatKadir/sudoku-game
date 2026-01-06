<template>
  <aside class="score-box" aria-live="polite">
    <h3>Score</h3>
    <div class="score-value" :class="flashClass">{{ displayScore }}</div>
  </aside>
</template>

<script setup lang="ts">
import { computed, isRef, type Ref, ref, watch } from 'vue';

const ANIMATION_MS = 500;
const props = defineProps<{ score: number | Ref<number> }>();
const scoreRef = isRef(props.score) ? (props.score as Ref<number>) : ref(props.score as number);
const displayScore = computed(() => scoreRef.value);

const flashClass = ref('');
let timeoutId: ReturnType<typeof setTimeout> | null = null;

watch(scoreRef, (newVal, oldVal) => {
  if (oldVal === undefined) return;
  const diff = newVal - oldVal;
  if (diff === 0) return;

  flashClass.value = diff > 0 ? 'score-up' : 'score-down';

  if (timeoutId) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }

  timeoutId = setTimeout(() => {
    flashClass.value = '';
    timeoutId = null;
  }, ANIMATION_MS);
});
</script>

<style scoped>
.score-box {
  min-width: var(--score-box-min-width);
  border: var(--border-width-medium) solid var(--color-text-secondary);
  background: var(--color-bg-secondary);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-md);
  text-align: center;
}
.score-box h3 {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
}
.score-value {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  transition:
    transform 160ms ease,
    background-color 320ms ease;
}

.score-value.score-up {
  animation: flash-green 500ms ease;
}

@keyframes flash-green {
  0% {
    transform: scale(1);
    background-color: transparent;
  }
  20% {
    transform: scale(1.06);
    background-color: rgba(56, 189, 248, 0.08);
  }
  60% {
    transform: scale(1.02);
    background-color: rgba(134, 239, 172, 0.15);
  }
  100% {
    transform: scale(1);
    background-color: transparent;
  }
}

.score-value.score-down {
  animation: flash-red 500ms ease;
}

@keyframes flash-red {
  0% {
    transform: scale(1);
    background-color: transparent;
  }
  20% {
    transform: scale(1.06);
    background-color: rgba(254, 202, 202, 0.08);
  }
  60% {
    transform: scale(1.02);
    background-color: rgba(248, 113, 113, 0.15);
  }
  100% {
    transform: scale(1);
    background-color: transparent;
  }
}
</style>
