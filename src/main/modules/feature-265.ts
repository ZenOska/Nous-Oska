export interface Feature265Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Infra - Implement WebContents crash/unresponsive handler with 1-click Tab Reload
 */
export class Feature265Service {
  private state: Feature265Config;

  constructor(initial: Partial<Feature265Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature265Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature265Config {
    return { ...this.state };
  }
}
