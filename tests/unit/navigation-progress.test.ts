import { describe, expect, it, vi } from 'vitest';
import { NavigationProgressTracker } from '../../src/main/navigation/progress.js';

describe('NavigationProgressTracker (#34)', () => {
  it('tracks independent tab loading states, clamps progress, and handles stop/fail', () => {
    const tracker = new NavigationProgressTracker();
    const listener = vi.fn();
    const unsub = tracker.subscribe(listener);

    expect(tracker.getProgress('t1')).toEqual({ tabId: 't1', status: 'idle', progress: 0 });

    tracker.startLoading('t1');
    tracker.setProgress('t1', 1.5);
    expect(tracker.getProgress('t1')).toEqual({ tabId: 't1', status: 'loading', progress: 1 });

    tracker.startLoading('t2', -0.4);
    expect(tracker.getProgress('t2').progress).toBe(0);

    tracker.failLoading('t2', -105);
    expect(tracker.getProgress('t2')).toEqual({
      tabId: 't2',
      status: 'failed',
      progress: 0,
      errorCode: -105,
    });

    tracker.stopLoading('t1');
    expect(tracker.getProgress('t1')).toEqual({ tabId: 't1', status: 'idle', progress: 0 });
    expect(listener).toHaveBeenCalledTimes(5);

    tracker.removeTab('t1');
    unsub();
  });
});
