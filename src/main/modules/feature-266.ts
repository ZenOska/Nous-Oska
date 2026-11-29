export interface Feature266Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Infra - Add Internationalization (i18n) framework & locale bundle loader
 */
export class Feature266Service {
  private state: Feature266Config;

  constructor(initial: Partial<Feature266Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature266Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature266Config {
    return { ...this.state };
  }
}
