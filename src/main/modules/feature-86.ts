export interface Feature86Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 4 : Modern UX - Build modular New Tab Page (nous://newtab) with Speed Dial & Quick Search
 */
export class Feature86Service {
  private state: Feature86Config;

  constructor(initial: Partial<Feature86Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature86Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature86Config {
    return { ...this.state };
  }
}
