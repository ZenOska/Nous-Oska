export interface Feature188Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 10 : Core - Build Peek Modal chrome (Expand to Tab, Open External, Escape close)
 */
export class Feature188Service {
  private state: Feature188Config;

  constructor(initial: Partial<Feature188Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature188Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature188Config {
    return { ...this.state };
  }
}
