import { describe, expect, it, vi } from 'vitest';
import type { WebContents } from 'electron';
import { NavigationController } from '../../src/main/navigation/controller.js';
import { ReloadController } from '../../src/renderer/navigation/reload-controller.js';
import type { RendererIpcClient } from '../../src/renderer/ipc/index.js';

function createMockWebContents() {
  return {
    isDestroyed: vi.fn(() => false),
    reload: vi.fn(),
    reloadIgnoringCache: vi.fn(),
    stop: vi.fn(),
    getURL: vi.fn(() => 'https://example.com'),
    getTitle: vi.fn(() => 'Example'),
    canGoBack: vi.fn(() => false),
    canGoForward: vi.fn(() => false),
    on: vi.fn(),
    removeListener: vi.fn(),
    send: vi.fn(),
  } as unknown as WebContents & {
    reload: ReturnType<typeof vi.fn>;
    reloadIgnoringCache: ReturnType<typeof vi.fn>;
    stop: ReturnType<typeof vi.fn>;
  };
}

describe('NavigationController reload and stop', () => {
  it('reloads normally and with cache bypass', () => {
    const wc = createMockWebContents();
    const controller = new NavigationController({ getWebContents: () => wc });

    expect(controller.reload({ tabId: 'tab-1' })).toBe(true);
    expect(wc.reload).toHaveBeenCalledTimes(1);
    expect(controller.getState().isLoading).toBe(true);

    expect(controller.reload({ tabId: 'tab-1', ignoreCache: true })).toBe(true);
    expect(wc.reloadIgnoringCache).toHaveBeenCalledTimes(1);
  });

  it('stops active loading and resets isLoading state', () => {
    const wc = createMockWebContents();
    const controller = new NavigationController({ getWebContents: () => wc });

    controller.reload({ tabId: 'tab-1' });
    expect(controller.stop('tab-1')).toBe(true);
    expect(wc.stop).toHaveBeenCalledTimes(1);
    expect(controller.getState().isLoading).toBe(false);
  });

  it('registers and unregisters navigation:reload and navigation:stop IPC handlers', () => {
    const handlers = new Map<string, (...args: unknown[]) => unknown>();
    const customIpcMain = {
      handle: vi.fn((ch: string, fn: (...args: unknown[]) => unknown) => handlers.set(ch, fn)),
      removeHandler: vi.fn((ch: string) => handlers.delete(ch)),
    };
    const wc = createMockWebContents();
    const controller = new NavigationController({
      getWebContents: () => wc,
      customIpcMain,
    });

    controller.registerIpcHandlers();
    expect(handlers.has('navigation:reload')).toBe(true);
    expect(handlers.has('navigation:stop')).toBe(true);

    controller.unregisterIpcHandlers();
    expect(handlers.has('navigation:reload')).toBe(false);
    expect(handlers.has('navigation:stop')).toBe(false);
  });
});

describe('ReloadController', () => {
  it('invokes reload and stop via IPC client and updates loading state', async () => {
    let stateListener: ((s: { isLoading: boolean }) => void) | undefined;
    const mockIpc = {
      isAvailable: () => true,
      onNavigationStateChange: vi.fn((cb: (s: { isLoading: boolean }) => void) => {
        stateListener = cb;
        return () => {};
      }),
      reload: vi.fn(async () => true),
      stop: vi.fn(async () => true),
    } as unknown as RendererIpcClient & {
      reload: ReturnType<typeof vi.fn>;
      stop: ReturnType<typeof vi.fn>;
    };

    const controller = new ReloadController({
      ipcClient: mockIpc,
      getTabId: () => 'tab-42',
    });

    await controller.triggerReload(true);
    expect(mockIpc.reload).toHaveBeenCalledWith({ tabId: 'tab-42', ignoreCache: true });

    stateListener?.({ isLoading: true });
    expect(controller.getIsLoading()).toBe(true);

    await controller.triggerStop();
    expect(mockIpc.stop).toHaveBeenCalledWith('tab-42');
    expect(controller.getIsLoading()).toBe(false);

    controller.destroy();
  });
});
