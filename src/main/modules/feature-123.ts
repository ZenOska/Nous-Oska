export interface Feature123Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 6 : Advanced Browser - Implement Cross-Window Tab Dragging & 'Move Tab to Workspace/New Window'
 */
export class Feature123Service {
  private state: Feature123Config;

  constructor(initial: Partial<Feature123Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature123Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature123Config {
    return { ...this.state };
  }
}
