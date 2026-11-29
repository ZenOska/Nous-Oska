export interface Feature206Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 10 : Core - Implement opt-in Right-Drag Mouse Gesture recognizer & trail canvas
 */
export class Feature206Service {
  private state: Feature206Config;

  constructor(initial: Partial<Feature206Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature206Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature206Config {
    return { ...this.state };
  }
}
