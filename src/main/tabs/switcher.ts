export interface SwitchableTabTarget {
  id: string;
  url: string;
  title: string;
  canGoBack: boolean;
  canGoForward: boolean;
  focusWebContents?: () => void;
  setVisible?: (visible: boolean) => void;
}

export interface TabSwitchEvent {
  previousTabId: string | null;
  activeTab: SwitchableTabTarget;
  switchedAt: number;
}

/**
 * Coordinates O(1) active-tab switching, view visibility toggling,
 * and address-bar / capability state restoration.
 */
export class TabSwitcher {
  private readonly targets: Map<string, SwitchableTabTarget> = new Map();
  private activeTabId: string | null = null;
  private readonly listeners: Set<(event: TabSwitchEvent) => void> = new Set();

  public register(target: SwitchableTabTarget): void {
    this.targets.set(target.id, target);
  }

  public unregister(tabId: string): boolean {
    const removed = this.targets.delete(tabId);
    if (removed && this.activeTabId === tabId) {
      this.activeTabId = null;
    }
    return removed;
  }

  public onSwitch(listener: (event: TabSwitchEvent) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public switchTo(tabId: string, focusContent = true): SwitchableTabTarget | null {
    const next = this.targets.get(tabId);
    if (!next) {
      return null;
    }

    const previousTabId = this.activeTabId;
    if (previousTabId && previousTabId !== tabId) {
      this.targets.get(previousTabId)?.setVisible?.(false);
    }

    next.setVisible?.(true);
    if (focusContent) {
      next.focusWebContents?.();
    }

    this.activeTabId = tabId;
    const event: TabSwitchEvent = {
      previousTabId,
      activeTab: next,
      switchedAt: Date.now(),
    };
    for (const listener of this.listeners) {
      listener(event);
    }

    return next;
  }

  public getActiveTabId(): string | null {
    return this.activeTabId;
  }
}
