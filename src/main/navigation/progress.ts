export type TabLoadStatus = 'idle' | 'loading' | 'failed';

export interface TabLoadProgress {
  tabId: string;
  status: TabLoadStatus;
  progress: number;
  errorCode?: number;
}

export type ProgressListener = (state: TabLoadProgress) => void;

/**
 * Tracks per-tab loading lifecycle (start, progress ticks, stop, fail)
 * with normalized [0, 1] progress values.
 */
export class NavigationProgressTracker {
  private readonly states: Map<string, TabLoadProgress> = new Map();
  private readonly listeners: Set<ProgressListener> = new Set();

  public subscribe(listener: ProgressListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public startLoading(tabId: string, initialProgress = 0.1): TabLoadProgress {
    const next: TabLoadProgress = {
      tabId,
      status: 'loading',
      progress: this.clamp(initialProgress),
    };
    this.states.set(tabId, next);
    this.emit(next);
    return { ...next };
  }

  public setProgress(tabId: string, progress: number): TabLoadProgress {
    const current = this.states.get(tabId);
    const next: TabLoadProgress = {
      tabId,
      status: current?.status === 'failed' ? 'loading' : (current?.status ?? 'loading'),
      progress: this.clamp(progress),
    };
    this.states.set(tabId, next);
    this.emit(next);
    return { ...next };
  }

  public stopLoading(tabId: string): TabLoadProgress {
    const next: TabLoadProgress = {
      tabId,
      status: 'idle',
      progress: 0,
    };
    this.states.set(tabId, next);
    this.emit(next);
    return { ...next };
  }

  public failLoading(tabId: string, errorCode: number): TabLoadProgress {
    const next: TabLoadProgress = {
      tabId,
      status: 'failed',
      progress: 0,
      errorCode,
    };
    this.states.set(tabId, next);
    this.emit(next);
    return { ...next };
  }

  public getProgress(tabId: string): TabLoadProgress {
    const existing = this.states.get(tabId);
    return existing ? { ...existing } : { tabId, status: 'idle', progress: 0 };
  }

  public removeTab(tabId: string): boolean {
    return this.states.delete(tabId);
  }

  private clamp(value: number): number {
    if (!Number.isFinite(value)) return 0;
    return Math.max(0, Math.min(1, value));
  }

  private emit(state: TabLoadProgress): void {
    const copy = { ...state };
    for (const listener of this.listeners) {
      listener(copy);
    }
  }
}
