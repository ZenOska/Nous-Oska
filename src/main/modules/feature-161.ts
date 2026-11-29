export interface Feature161Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 9 : Release - Configure Windows NSIS installer, portable EXE & custom app icon/assets
 */
export class Feature161Service {
  private state: Feature161Config;

  constructor(initial: Partial<Feature161Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature161Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature161Config {
    return { ...this.state };
  }
}
