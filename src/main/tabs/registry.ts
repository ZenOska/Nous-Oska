import type { MainTabRecord, TabRegistrySnapshot } from '../../shared/tabs.js';

export const DEFAULT_MAX_TABS = 200;

export type TabRegistryListener = (snapshot: TabRegistrySnapshot) => void;

/**
 * Authoritative main-process tab registry supporting ordered multi-tab
 * concurrency, resource bounds, and reactive snapshot broadcasting.
 */
export class MainTabRegistry {
  private readonly tabs: MainTabRecord[] = [];
  private activeTabId: string | null = null;
  private nextSeq = 1;
  private readonly listeners: Set<TabRegistryListener> = new Set();

  constructor(private readonly maxTabs: number = DEFAULT_MAX_TABS) {}

  public subscribe(listener: TabRegistryListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public createTab(
    options: { id?: string; url?: string; title?: string; activate?: boolean; pinned?: boolean } = {},
  ): MainTabRecord {
    if (this.tabs.length >= this.maxTabs) {
      throw new Error(`Maximum tab limit reached (${this.maxTabs})`);
    }

    const id = options.id ?? `tab-${this.nextSeq++}`;
    if (this.tabs.some((t) => t.id === id)) {
      throw new Error(`Duplicate tab id: ${id}`);
    }

    const record: MainTabRecord = {
      id,
      title: options.title ?? 'New Tab',
      url: options.url ?? 'about:blank',
      isLoading: false,
      canGoBack: false,
      canGoForward: false,
      pinned: Boolean(options.pinned),
      muted: false,
      createdAt: Date.now(),
    };

    this.tabs.push(record);
    if (options.activate !== false || this.activeTabId === null) {
      this.activeTabId = id;
    }

    this.emit();
    return { ...record };
  }

  public reorderTab(tabId: string, targetIndex: number): boolean {
    const currentIndex = this.tabs.findIndex((t) => t.id === tabId);
    if (currentIndex === -1) {
      return false;
    }

    const clamped = Math.max(0, Math.min(targetIndex, this.tabs.length - 1));
    if (clamped === currentIndex) {
      return true;
    }

    const [moved] = this.tabs.splice(currentIndex, 1);
    this.tabs.splice(clamped, 0, moved);
    this.emit();
    return true;
  }

  public setActiveTab(tabId: string): MainTabRecord | null {
    const found = this.tabs.find((t) => t.id === tabId);
    if (!found) {
      return null;
    }

    this.activeTabId = tabId;
    this.emit();
    return { ...found };
  }

  public updateTab(
    tabId: string,
    patch: Partial<Omit<MainTabRecord, 'id' | 'createdAt'>>,
  ): MainTabRecord | null {
    const found = this.tabs.find((t) => t.id === tabId);
    if (!found) {
      return null;
    }

    Object.assign(found, patch);
    this.emit();
    return { ...found };
  }

  public removeTab(tabId: string): MainTabRecord | null {
    const index = this.tabs.findIndex((t) => t.id === tabId);
    if (index === -1) {
      return null;
    }

    const [removed] = this.tabs.splice(index, 1);
    if (this.activeTabId === tabId) {
      if (this.tabs.length > 0) {
        const nextIndex = Math.min(index, this.tabs.length - 1);
        this.activeTabId = this.tabs[nextIndex].id;
      } else {
        this.activeTabId = null;
      }
    }

    this.emit();
    return { ...removed };
  }

  public getSnapshot(): TabRegistrySnapshot {
    return {
      tabs: this.tabs.map((t) => ({ ...t })),
      activeTabId: this.activeTabId,
    };
  }

  public getCount(): number {
    return this.tabs.length;
  }

  private emit(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
