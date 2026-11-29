export interface Feature178Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 10 : Core - Add instant Horizontal <-> Vertical Tab layout switcher in toolbar/settings
 */
export class Feature178Service {
  private state: Feature178Config;

  constructor(initial: Partial<Feature178Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature178Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature178Config {
    return { ...this.state };
  }
}
