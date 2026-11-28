export interface ClosedTabSnapshot {
  url: string;
  title: string;
  faviconUrl?: string;
  pinned: boolean;
  closedAt: number;
}

export const DEFAULT_CLOSED_TAB_CAPACITY = 25;

/**
 * Bounded LIFO stack storing recently closed tabs for Ctrl+Shift+T restoration.
 */
export class ClosedTabStack {
  private readonly stack: ClosedTabSnapshot[] = [];

  constructor(private readonly capacity: number = DEFAULT_CLOSED_TAB_CAPACITY) {}

  public push(snapshot: ClosedTabSnapshot): boolean {
    if (snapshot.url === 'about:blank') {
      return false;
    }

    if (this.stack.length >= this.capacity) {
      this.stack.shift();
    }
    this.stack.push({ ...snapshot });
    return true;
  }

  public pop(): ClosedTabSnapshot | null {
    return this.stack.pop() ?? null;
  }

  public peek(): ClosedTabSnapshot | null {
    const last = this.stack[this.stack.length - 1];
    return last ? { ...last } : null;
  }

  public size(): number {
    return this.stack.length;
  }

  public clear(): void {
    this.stack.length = 0;
  }
}

export interface ClosableTabEntry {
  id: string;
  url: string;
  title: string;
  faviconUrl?: string;
  pinned: boolean;
  disposeView?: () => void;
}

export interface TabCloseResult {
  closedId: string;
  nextActiveId: string | null;
  recordedInStack: boolean;
}

/**
 * Coordinates tab closure, WebContentsView disposal, adjacent-tab focus transfer,
 * and recently closed tab snapshot recording.
 */
export class TabCloser {
  constructor(private readonly closedStack: ClosedTabStack = new ClosedTabStack()) {}

  public closeTab(
    orderedTabs: ClosableTabEntry[],
    targetId: string,
    activeTabId: string | null,
  ): TabCloseResult | null {
    const index = orderedTabs.findIndex((t) => t.id === targetId);
    if (index === -1) {
      return null;
    }

    const target = orderedTabs[index];
    target.disposeView?.();

    const recordedInStack = this.closedStack.push({
      url: target.url,
      title: target.title,
      faviconUrl: target.faviconUrl,
      pinned: target.pinned,
      closedAt: Date.now(),
    });

    const remaining = orderedTabs.filter((t) => t.id !== targetId);
    let nextActiveId = activeTabId;

    if (activeTabId === targetId) {
      if (remaining.length > 0) {
        const nextIndex = Math.min(index, remaining.length - 1);
        nextActiveId = remaining[nextIndex].id;
      } else {
        nextActiveId = null;
      }
    }

    return {
      closedId: targetId,
      nextActiveId,
      recordedInStack,
    };
  }

  public reopenLastClosed(): ClosedTabSnapshot | null {
    return this.closedStack.pop();
  }

  public getClosedStack(): ClosedTabStack {
    return this.closedStack;
  }
}
