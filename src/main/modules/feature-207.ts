export interface Feature207Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 10 : Core - Build Quick Dev Overlay (JSON tree prettifier, JWT decoder, Copy as cURL/HAR)
 */
export class Feature207Service {
  private state: Feature207Config;

  constructor(initial: Partial<Feature207Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature207Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature207Config {
    return { ...this.state };
  }
}
