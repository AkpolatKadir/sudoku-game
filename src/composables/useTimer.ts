import { onUnmounted, ref } from 'vue';

function useTimer() {
  const elapsedSeconds = ref(0);
  let timerInterval: ReturnType<typeof setInterval> | null = null;

  function start() {
    if (timerInterval) clearInterval(timerInterval);
    elapsedSeconds.value = 0;
    timerInterval = setInterval(() => {
      elapsedSeconds.value++;
    }, 1000);
  }

  function stop() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function reset() {
    stop();
    elapsedSeconds.value = 0;
  }

  onUnmounted(() => {
    stop();
  });

  return {
    elapsedSeconds,
    start,
    stop,
    reset,
  };
}

export { useTimer };
