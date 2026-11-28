export interface TabLifecycleTarget {
  id: string;
  pinned?: boolean;
  isDirtyForm?: boolean;
  destroyWebContents: () => void;
}

export interface CloseLifecycleResult {
  closedId: string;
  nextActiveId: string | null;
  shouldSpawnDefaultTab: boolean;
}

/**
 * Coordinates safe tab closure, WebContents disposal, and adjacent-tab focus resolution.
 */
export class TabCloseLifecycle {
  public close(
    orderedTabs: TabLifecycleTarget[],
    targetId: string,
    activeTabId: string | null,
    force = false,
  ): CloseLifecycleResult | null {
    const index = orderedTabs.findIndex((t) => t.id === targetId);
    if (index === -1) {
      return null;
    }

    const target = orderedTabs[index];
    if (target.pinned && !force) {
      return null;
    }

    target.destroyWebContents();

    const remaining = orderedTabs.filter((t) => t.id !== targetId);
    if (remaining.length === 0) {
      return {
        closedId: targetId,
        nextActiveId: null,
        shouldSpawnDefaultTab: true,
      };
    }

    let nextActiveId = activeTabId;
    if (activeTabId === targetId) {
      const nextIndex = Math.min(index, remaining.length - 1);
      nextActiveId = remaining[nextIndex].id;
    }

    return {
      closedId: targetId,
      nextActiveId,
      shouldSpawnDefaultTab: false,
    };
  }
}
