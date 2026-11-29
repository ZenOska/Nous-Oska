export type TabContextAction =
  | 'reload'
  | 'duplicate'
  | 'toggle-pin'
  | 'toggle-mute'
  | 'close'
  | 'close-others'
  | 'close-to-right';

export interface TabContextTarget {
  id: string;
  pinned: boolean;
  muted: boolean;
}

export interface TabContextMenuItem {
  action: TabContextAction;
  label: string;
  enabled: boolean;
}

export interface TabContextHandlers {
  reload?: (tabId: string) => void;
  duplicate?: (tabId: string) => void;
  togglePin?: (tabId: string) => void;
  toggleMute?: (tabId: string) => void;
  close?: (tabId: string) => void;
  closeOthers?: (tabId: string) => void;
  closeToRight?: (tabId: string) => void;
}

/**
 * Builds context menu descriptors for a target tab and dispatches selected actions.
 */
export class TabContextMenuBuilder {
  public build(tabs: TabContextTarget[], targetId: string): TabContextMenuItem[] {
    const index = tabs.findIndex((t) => t.id === targetId);
    if (index === -1) {
      return [];
    }

    const target = tabs[index];
    const hasOthers = tabs.length > 1;
    const hasRight = index < tabs.length - 1;

    return [
      { action: 'reload', label: 'Reload', enabled: true },
      { action: 'duplicate', label: 'Duplicate', enabled: true },
      { action: 'toggle-pin', label: target.pinned ? 'Unpin Tab' : 'Pin Tab', enabled: true },
      { action: 'toggle-mute', label: target.muted ? 'Unmute Tab' : 'Mute Tab', enabled: true },
      { action: 'close', label: 'Close Tab', enabled: true },
      { action: 'close-others', label: 'Close Other Tabs', enabled: hasOthers },
      { action: 'close-to-right', label: 'Close Tabs to the Right', enabled: hasRight },
    ];
  }

  public dispatch(
    action: TabContextAction,
    targetId: string,
    handlers: TabContextHandlers,
  ): boolean {
    switch (action) {
      case 'reload':
        handlers.reload?.(targetId);
        return Boolean(handlers.reload);
      case 'duplicate':
        handlers.duplicate?.(targetId);
        return Boolean(handlers.duplicate);
      case 'toggle-pin':
        handlers.togglePin?.(targetId);
        return Boolean(handlers.togglePin);
      case 'toggle-mute':
        handlers.toggleMute?.(targetId);
        return Boolean(handlers.toggleMute);
      case 'close':
        handlers.close?.(targetId);
        return Boolean(handlers.close);
      case 'close-others':
        handlers.closeOthers?.(targetId);
        return Boolean(handlers.closeOthers);
      case 'close-to-right':
        handlers.closeToRight?.(targetId);
        return Boolean(handlers.closeToRight);
    }
  }
}
