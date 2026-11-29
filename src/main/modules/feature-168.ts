export interface Feature168Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 9 : Release - Integrate electron-updater with staged rollout & Release Notes modal
 */
export class Feature168Service {
  private state: Feature168Config;

  constructor(initial: Partial<Feature168Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature168Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature168Config {
    return { ...this.state };
  }
}
