export interface BroadcastTarget {
  id: string;
  isDestroyed: () => boolean;
  send: (channel: string, payload: unknown) => void;
}

export const PREFERENCES_CHANGED_CHANNEL = 'preferences:changed';

/**
 * Broadcasts live preference updates to all active, non-destroyed renderer views.
 */
export class PreferencesBroadcaster {
  private readonly targets: Map<string, BroadcastTarget> = new Map();

  public registerTarget(target: BroadcastTarget): () => void {
    this.targets.set(target.id, target);
    return () => this.targets.delete(target.id);
  }

  public broadcast(preferencesSnapshot: Record<string, unknown>): number {
    let delivered = 0;
    for (const [id, target] of Array.from(this.targets.entries())) {
      if (target.isDestroyed()) {
        this.targets.delete(id);
        continue;
      }
      target.send(PREFERENCES_CHANGED_CHANNEL, preferencesSnapshot);
      delivered++;
    }
    return delivered;
  }

  public getTargetCount(): number {
    return this.targets.size;
  }
}
