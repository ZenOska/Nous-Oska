export interface Feature271Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Infra - Add automated PR size, license-header & dead-code check in GitHub Actions
 */
export class Feature271Service {
  private state: Feature271Config;

  constructor(initial: Partial<Feature271Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature271Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature271Config {
    return { ...this.state };
  }
}
