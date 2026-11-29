import type { Rectangle, WebContents } from 'electron';

export interface IsolatedTabView {
  setBounds: (bounds: Rectangle) => void;
  setVisible: (visible: boolean) => void;
  webContents: WebContents & { close?: () => void };
}

export type TabViewFactory = (tabId: string) => IsolatedTabView;

/**
 * Manages isolated WebContentsView instances per tab in the main process,
 * ensuring independent navigation stacks, bounds synchronization, and clean disposal.
 */
export class TabViewRegistry {
  private readonly views: Map<string, IsolatedTabView> = new Map();
  private activeTabId: string | null = null;
  private currentBounds: Rectangle = { x: 0, y: 0, width: 1200, height: 800 };

  constructor(private readonly createView: TabViewFactory) {}

  public createTabView(tabId: string, activate = true): IsolatedTabView {
    const existing = this.views.get(tabId);
    if (existing) {
      if (activate) this.activateTabView(tabId);
      return existing;
    }

    const view = this.createView(tabId);
    view.setBounds(this.currentBounds);
    view.setVisible(activate);
    this.views.set(tabId, view);

    if (activate) {
      this.activateTabView(tabId);
    }

    return view;
  }

  public activateTabView(tabId: string): IsolatedTabView | null {
    const target = this.views.get(tabId);
    if (!target) {
      return null;
    }

    for (const [id, view] of this.views.entries()) {
      view.setVisible(id === tabId);
    }
    target.setBounds(this.currentBounds);
    this.activeTabId = tabId;
    return target;
  }

  public resizeAll(bounds: Rectangle): void {
    this.currentBounds = { ...bounds };
    for (const view of this.views.values()) {
      view.setBounds(this.currentBounds);
    }
  }

  public closeTabView(tabId: string): boolean {
    const view = this.views.get(tabId);
    if (!view) {
      return false;
    }

    this.views.delete(tabId);
    if (!view.webContents.isDestroyed()) {
      view.webContents.close?.();
    }

    if (this.activeTabId === tabId) {
      const remaining = Array.from(this.views.keys());
      this.activeTabId = remaining.length > 0 ? remaining[remaining.length - 1] : null;
      if (this.activeTabId) {
        this.activateTabView(this.activeTabId);
      }
    }

    return true;
  }

  public getActiveTabId(): string | null {
    return this.activeTabId;
  }

  public getView(tabId: string): IsolatedTabView | undefined {
    return this.views.get(tabId);
  }

  public getViewCount(): number {
    return this.views.size;
  }

  public destroyAll(): void {
    for (const tabId of Array.from(this.views.keys())) {
      this.closeTabView(tabId);
    }
  }
}
