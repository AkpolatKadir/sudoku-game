import { useTimer } from '../useTimer';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should initialize with 0 elapsed seconds', () => {
    const timer = useTimer();
    expect(timer.elapsedSeconds.value).toBe(0);
  });

  it('should increment elapsed seconds when started', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(1);

    vi.advanceTimersByTime(2000);
    expect(timer.elapsedSeconds.value).toBe(3);
  });

  it('should stop incrementing when stopped', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(2000);
    expect(timer.elapsedSeconds.value).toBe(2);

    timer.stop();
    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(2);
  });

  it('should reset to 0 and stop when reset is called', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(3000);
    expect(timer.elapsedSeconds.value).toBe(3);

    timer.reset();
    expect(timer.elapsedSeconds.value).toBe(0);

    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(0);
  });

  it('should restart timer when start is called again', () => {
    const timer = useTimer();
    timer.start();

    vi.advanceTimersByTime(2000);
    expect(timer.elapsedSeconds.value).toBe(2);

    timer.start();
    expect(timer.elapsedSeconds.value).toBe(0);

    vi.advanceTimersByTime(1000);
    expect(timer.elapsedSeconds.value).toBe(1);
  });

  it('should clear previous interval when starting multiple times', () => {
    const timer = useTimer();
    const clearIntervalSpy = vi.spyOn(global, 'clearInterval');

    timer.start();
    timer.start();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });
});
