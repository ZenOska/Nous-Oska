export interface Feature127Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 7 : AI - Build collapsible & resizable AI Sidebar docked right (Ctrl+Shift+A)
 */
export class Feature127Service {
  private state: Feature127Config;

  constructor(initial: Partial<Feature127Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature127Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature127Config {
    return { ...this.state };
  }
}
