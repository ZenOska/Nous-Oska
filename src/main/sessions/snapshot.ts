export interface SessionTabSnapshot {
  url: string;
  title: string;
  pinned: boolean;
  isPrivate?: boolean;
  scrollY?: number;
}

export interface SessionWindowSnapshot {
  id: string;
  activeTabIndex: number;
  tabs: SessionTabSnapshot[];
}

export interface SessionSnapshot {
  version: number;
  savedAt: number;
  windows: SessionWindowSnapshot[];
}

/**
 * Serializes active windows/tabs while filtering out private tabs,
 * and manages unclean-shutdown crash recovery state.
 */
export class SessionSnapshotManager {
  private uncleanShutdownLock = false;

  public markSessionStarted(): void {
    this.uncleanShutdownLock = true;
  }

  public markCleanShutdown(): void {
    this.uncleanShutdownLock = false;
  }

  public needsCrashRecovery(): boolean {
    return this.uncleanShutdownLock;
  }

  public createSnapshot(windows: SessionWindowSnapshot[]): SessionSnapshot {
    const filteredWindows = windows
      .map((w) => {
        const publicTabs = w.tabs.filter((t) => !t.isPrivate);
        const clampedIndex =
          publicTabs.length > 0 ? Math.max(0, Math.min(w.activeTabIndex, publicTabs.length - 1)) : 0;
        return {
          id: w.id,
          activeTabIndex: clampedIndex,
          tabs: publicTabs.map((t) => ({
            url: t.url,
            title: t.title,
            pinned: t.pinned,
            scrollY: t.scrollY,
          })),
        };
      })
      .filter((w) => w.tabs.length > 0);

    return {
      version: 1,
      savedAt: Date.now(),
      windows: filteredWindows,
    };
  }

  public serialize(snapshot: SessionSnapshot): string {
    return JSON.stringify(snapshot);
  }

  public deserialize(raw: string): SessionSnapshot | null {
    try {
      const parsed = JSON.parse(raw) as Partial<SessionSnapshot>;
      if (parsed.version !== 1 || !Array.isArray(parsed.windows)) {
        return null;
      }
      return {
        version: 1,
        savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : 0,
        windows: parsed.windows,
      };
    } catch {
      return null;
    }
  }
}
