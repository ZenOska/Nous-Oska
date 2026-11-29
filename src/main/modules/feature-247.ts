export interface Feature247Config {
  enabled: boolean;
  updatedAt: number;
}

/**
 * Service module for: Phase 11 : Innovation - Integrate local Whisper.cpp / ONNX transcription & Command Palette intent router
 */
export class Feature247Service {
  private state: Feature247Config;

  constructor(initial: Partial<Feature247Config> = {}) {
    this.state = {
      enabled: initial.enabled ?? true,
      updatedAt: initial.updatedAt ?? Date.now(),
    };
  }

  public isEnabled(): boolean {
    return this.state.enabled;
  }

  public setEnabled(enabled: boolean): Feature247Config {
    this.state = { enabled, updatedAt: Date.now() };
    return { ...this.state };
  }

  public getSnapshot(): Feature247Config {
    return { ...this.state };
  }
}
