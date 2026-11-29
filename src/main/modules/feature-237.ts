export interface Feature237Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 11 : Innovation - Build background Page-Change Watcher scheduler & CSS-selector text extractor
 */
export class Feature237Service {
  private state: Feature237Config;

  constructor(initial: Partial<Feature237Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature237Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature237Config {
    return { ...this.state };
  }
}
