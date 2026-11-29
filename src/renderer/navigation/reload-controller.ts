import type { RendererIpcClient } from '../ipc/index.js';

export interface ReloadControllerOptions {
  refreshBtn?: HTMLElement | null;
  ipcClient?: RendererIpcClient;
  getTabId?: () => string | undefined;
  onReload?: (ignoreCache: boolean) => void;
  onStop?: () => void;
}

/**
 * Manages the dual-state Reload/Stop toolbar button, loading state sync,
 * and keyboard shortcuts (Ctrl+R, F5, Ctrl+Shift+R, Ctrl+F5, Escape).
 */
export class ReloadController {
  private readonly refreshBtn: HTMLElement | null;
  private readonly ipcClient?: RendererIpcClient;
  private readonly getTabIdCallback?: () => string | undefined;
  private readonly onReloadCallback?: (ignoreCache: boolean) => void;
  private readonly onStopCallback?: () => void;

  private isLoading = false;
  private unsubscribeState?: () => void;
  private boundClickHandler?: (e: MouseEvent) => void;
  private boundKeyDownHandler?: (e: KeyboardEvent) => void;

  constructor(options: ReloadControllerOptions = {}) {
    this.refreshBtn = options.refreshBtn ?? null;
    this.ipcClient = options.ipcClient;
    this.getTabIdCallback = options.getTabId;
    this.onReloadCallback = options.onReload;
    this.onStopCallback = options.onStop;

    this.init();
  }

  public init(): void {
    this.updateUI();

    if (this.refreshBtn) {
      this.boundClickHandler = (e: MouseEvent) => {
        if (this.isLoading) {
          void this.triggerStop();
        } else {
          void this.triggerReload(Boolean(e.shiftKey));
        }
      };
      this.refreshBtn.addEventListener('click', this.boundClickHandler);
    }

    if (typeof document !== 'undefined') {
      this.boundKeyDownHandler = (e: KeyboardEvent) => {
        this.handleKeyboardShortcut(e);
      };
      document.addEventListener('keydown', this.boundKeyDownHandler);
    }

    if (this.ipcClient?.isAvailable()) {
      this.unsubscribeState = this.ipcClient.onNavigationStateChange((state) => {
        this.setLoading(Boolean(state.isLoading));
      });
    }
  }

  public setLoading(loading: boolean): void {
    if (this.isLoading === loading) {
      return;
    }
    this.isLoading = loading;
    this.updateUI();
  }

  public getIsLoading(): boolean {
    return this.isLoading;
  }

  public async triggerReload(ignoreCache = false): Promise<boolean> {
    if (this.ipcClient?.isAvailable()) {
      try {
        return await this.ipcClient.reload({
          tabId: this.getTabIdCallback?.(),
          ignoreCache,
        });
      } catch {
        return false;
      }
    }

    this.onReloadCallback?.(ignoreCache);
    return true;
  }

  public async triggerStop(): Promise<boolean> {
    if (this.ipcClient?.isAvailable()) {
      try {
        const stopped = await this.ipcClient.stop(this.getTabIdCallback?.());
        if (stopped) {
          this.setLoading(false);
        }
        return stopped;
      } catch {
        return false;
      }
    }

    this.setLoading(false);
    this.onStopCallback?.();
    return true;
  }

  private handleKeyboardShortcut(e: KeyboardEvent): void {
    const mod = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();

    if (key === 'escape' && this.isLoading) {
      e.preventDefault();
      void this.triggerStop();
      return;
    }

    if (e.key === 'F5' || (mod && key === 'r')) {
      e.preventDefault();
      const ignoreCache = Boolean(e.shiftKey || (e.key === 'F5' && mod));
      void this.triggerReload(ignoreCache);
    }
  }

  private updateUI(): void {
    if (!this.refreshBtn) {
      return;
    }

    if (this.isLoading) {
      this.refreshBtn.setAttribute('data-loading', 'true');
      this.refreshBtn.setAttribute('aria-label', 'Stop loading');
      this.refreshBtn.setAttribute('title', 'Stop loading (Esc)');
    } else {
      this.refreshBtn.removeAttribute('data-loading');
      this.refreshBtn.setAttribute('aria-label', 'Reload page');
      this.refreshBtn.setAttribute('title', 'Reload page (Ctrl+R)');
    }
  }

  public destroy(): void {
    if (this.refreshBtn && this.boundClickHandler) {
      this.refreshBtn.removeEventListener('click', this.boundClickHandler);
    }
    if (typeof document !== 'undefined' && this.boundKeyDownHandler) {
      document.removeEventListener('keydown', this.boundKeyDownHandler);
    }
    this.unsubscribeState?.();
  }
}
