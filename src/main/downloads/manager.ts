export type DownloadState = 'progressing' | 'paused' | 'completed' | 'cancelled' | 'interrupted';

export interface DownloadRecord {
  id: string;
  url: string;
  filename: string;
  receivedBytes: number;
  totalBytes: number;
  state: DownloadState;
  startedAt: number;
  completedAt?: number;
}

/**
 * Manages active and historical download items, progress tracking, and lifecycle controls.
 */
export class DownloadManager {
  private readonly items: Map<string, DownloadRecord> = new Map();
  private nextId = 1;

  public startDownload(url: string, filename: string, totalBytes = 0): DownloadRecord {
    const record: DownloadRecord = {
      id: `dl-${this.nextId++}`,
      url,
      filename: filename.trim() || 'download',
      receivedBytes: 0,
      totalBytes: Math.max(0, totalBytes),
      state: 'progressing',
      startedAt: Date.now(),
    };
    this.items.set(record.id, record);
    return { ...record };
  }

  public updateProgress(id: string, receivedBytes: number, totalBytes?: number): DownloadRecord | null {
    const item = this.items.get(id);
    if (!item || (item.state !== 'progressing' && item.state !== 'paused')) {
      return null;
    }
    item.receivedBytes = Math.max(0, receivedBytes);
    if (typeof totalBytes === 'number' && totalBytes >= 0) {
      item.totalBytes = totalBytes;
    }
    return { ...item };
  }

  public pause(id: string): boolean {
    const item = this.items.get(id);
    if (!item || item.state !== 'progressing') return false;
    item.state = 'paused';
    return true;
  }

  public resume(id: string): boolean {
    const item = this.items.get(id);
    if (!item || item.state !== 'paused') return false;
    item.state = 'progressing';
    return true;
  }

  public cancel(id: string): boolean {
    const item = this.items.get(id);
    if (!item || (item.state !== 'progressing' && item.state !== 'paused')) return false;
    item.state = 'cancelled';
    return true;
  }

  public complete(id: string): boolean {
    const item = this.items.get(id);
    if (!item || item.state !== 'progressing') return false;
    item.state = 'completed';
    item.completedAt = Date.now();
    if (item.totalBytes > 0) {
      item.receivedBytes = item.totalBytes;
    }
    return true;
  }

  public fail(id: string): boolean {
    const item = this.items.get(id);
    if (!item || (item.state !== 'progressing' && item.state !== 'paused')) return false;
    item.state = 'interrupted';
    return true;
  }

  public getProgressPercent(id: string): number {
    const item = this.items.get(id);
    if (!item || item.totalBytes <= 0) return 0;
    return Math.min(100, Math.round((item.receivedBytes / item.totalBytes) * 100));
  }

  public getActiveCount(): number {
    let count = 0;
    for (const item of this.items.values()) {
      if (item.state === 'progressing' || item.state === 'paused') {
        count++;
      }
    }
    return count;
  }

  public list(): DownloadRecord[] {
    return Array.from(this.items.values()).map((i) => ({ ...i }));
  }
}
