export interface Feature240Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 11 : Innovation - Implement OS drag-out & 1-click Copy All / Save to Collection from Dropzone
 */
export class Feature240Service {
  private state: Feature240Config;

  constructor(initial: Partial<Feature240Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature240Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature240Config {
    return { ...this.state };
  }
}
