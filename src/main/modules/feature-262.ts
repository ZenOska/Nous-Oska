export interface Feature262Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Infra - Build Window State & Multi-Monitor Bounds persistence manager
 */
export class Feature262Service {
  private state: Feature262Config;

  constructor(initial: Partial<Feature262Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature262Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature262Config {
    return { ...this.state };
  }
}
