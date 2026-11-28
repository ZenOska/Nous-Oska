export type EphemeralSessionKind = 'private' | 'burner';

export interface EphemeralSessionRecord {
  id: string;
  partition: string;
  kind: EphemeralSessionKind;
  createdAt: number;
  onDispose?: () => void;
}

/**
 * Allocates strictly non-persistent Electron session partitions for Private
 * Windows and Zero-Trust Burner Tabs, ensuring clean disposal on close.
 */
export class PrivateSessionRegistry {
  private readonly sessions: Map<string, EphemeralSessionRecord> = new Map();
  private seq = 1;

  public allocate(kind: EphemeralSessionKind, onDispose?: () => void): EphemeralSessionRecord {
    const id = `${kind}-${this.seq++}`;
    // Non-persistent partition (never prefixed with 'persist:')
    const partition = `ephemeral:${id}`;
    const record: EphemeralSessionRecord = {
      id,
      partition,
      kind,
      createdAt: Date.now(),
      onDispose,
    };
    this.sessions.set(id, record);
    return { ...record };
  }

  public dispose(id: string): boolean {
    const record = this.sessions.get(id);
    if (!record) return false;
    this.sessions.delete(id);
    record.onDispose?.();
    return true;
  }

  public getActiveCount(): number {
    return this.sessions.size;
  }

  public disposeAll(): number {
    let count = 0;
    for (const id of Array.from(this.sessions.keys())) {
      if (this.dispose(id)) count++;
    }
    return count;
  }
}
