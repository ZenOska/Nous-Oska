export interface DraggableTabItem {
  id: string;
  pinned?: boolean;
}

export interface TabDragResult<T extends DraggableTabItem> {
  items: T[];
  moved: boolean;
  fromIndex: number;
  toIndex: number;
}

/**
 * Handles optimistic drag-to-reorder calculations for horizontal and vertical tab strips,
 * respecting pinned-tab boundary isolation.
 */
export class TabDragController {
  public reorder<T extends DraggableTabItem>(
    tabs: T[],
    draggedId: string,
    targetIndex: number,
  ): TabDragResult<T> {
    const fromIndex = tabs.findIndex((t) => t.id === draggedId);
    if (fromIndex === -1) {
      return { items: [...tabs], moved: false, fromIndex: -1, toIndex: -1 };
    }

    const dragged = tabs[fromIndex];
    const pinnedCount = tabs.filter((t) => Boolean(t.pinned)).length;

    // Pinned tabs stay within [0, pinnedCount - 1]; unpinned tabs stay within [pinnedCount, len - 1]
    const minIndex = dragged.pinned ? 0 : pinnedCount;
    const maxIndex = dragged.pinned ? Math.max(0, pinnedCount - 1) : Math.max(pinnedCount, tabs.length - 1);
    const toIndex = Math.max(minIndex, Math.min(targetIndex, maxIndex));

    if (toIndex === fromIndex) {
      return { items: [...tabs], moved: false, fromIndex, toIndex };
    }

    const next = [...tabs];
    const [removed] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, removed);

    return { items: next, moved: true, fromIndex, toIndex };
  }
}
