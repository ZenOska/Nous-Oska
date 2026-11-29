export interface Feature197Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 10 : Core - Implement MV3 chrome.storage, chrome.tabs & declarativeNetRequest bridge
 */
export class Feature197Service {
  private state: Feature197Config;

  constructor(initial: Partial<Feature197Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature197Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature197Config {
    return { ...this.state };
  }
}
