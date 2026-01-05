import { useTimer } from '../useTimer';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes with 0 elapsed seconds', () => {
    const timer = useTimer();
    expect(timer.elapsedSeconds.value).toBe(0);
  });

  it('increments elapsed seconds when started', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(1);

    vi.advanceTimersByTime(2000);
    expect(timer.elapsedSeconds.value).toBe(3);
  });

  it('stops incrementing when stopped', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(2000);
    expect(timer.elapsedSeconds.value).toBe(2);

    timer.stop();
    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(2);
  });

  it('resets to 0 and stops when reset is called', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(3000);
    expect(timer.elapsedSeconds.value).toBe(3);

    timer.reset();
    expect(timer.elapsedSeconds.value).toBe(0);

    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(0);
  });

  it('restarts timer when start is called again', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(2000);
    expect(timer.elapsedSeconds.value).toBe(2);

    timer.start();
    expect(timer.elapsedSeconds.value).toBe(0);

    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(1);
  });

  it('clears previous interval when starting multiple times', () => {
    const timer = useTimer();
    const clearIntervalSpy = vi.spyOn(global, 'clearInterval');

    timer.start();
    timer.start();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });
});
