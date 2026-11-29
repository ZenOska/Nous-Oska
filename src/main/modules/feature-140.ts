export interface Feature140Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 7 : AI - Add 'Ask About Selection' floating mini-pill on text highlight
 */
export class Feature140Service {
  private state: Feature140Config;

  constructor(initial: Partial<Feature140Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature140Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature140Config {
    return { ...this.state };
  }
}
