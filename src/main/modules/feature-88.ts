export interface Feature88Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 4 : Modern UX - Support custom NTP backgrounds (Solid, Gradient, Local Image, Unsplash-opt-in)
 */
export class Feature88Service {
  private state: Feature88Config;

  constructor(initial: Partial<Feature88Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature88Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature88Config {
    return { ...this.state };
  }
}
