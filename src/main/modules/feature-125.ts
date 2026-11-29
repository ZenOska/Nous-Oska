export interface Feature125Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 6 : Advanced Browser - Add Synced Scroll option for Split View (compare docs/diffs side-by-side)
 */
export class Feature125Service {
  private state: Feature125Config;

  constructor(initial: Partial<Feature125Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature125Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature125Config {
    return { ...this.state };
  }
}
