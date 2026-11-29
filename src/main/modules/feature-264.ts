export interface Feature264Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Infra - Build internal nous://* custom protocol router (settings, history, bookmarks, newtab)
 */
export class Feature264Service {
  private state: Feature264Config;

  constructor(initial: Partial<Feature264Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature264Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature264Config {
    return { ...this.state };
  }
}
