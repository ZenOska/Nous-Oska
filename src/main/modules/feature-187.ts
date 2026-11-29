export interface Feature187Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 10 : Core - Intercept Shift+Click / Alt+Click in webContents for Glance/Peek preview
 */
export class Feature187Service {
  private state: Feature187Config;

  constructor(initial: Partial<Feature187Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature187Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature187Config {
    return { ...this.state };
  }
}
