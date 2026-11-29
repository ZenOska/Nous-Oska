export interface BookmarksViewNode {
  id: string;
  parentId: string | null;
  type: 'folder' | 'bookmark';
  title: string;
  url?: string;
}

export interface BreadcrumbItem {
  id: string | null;
  title: string;
}

/**
 * Provides folder navigation, breadcrumb resolution, search filtering,
 * and JSON export/import for the nous://bookmarks manager page.
 */
export class BookmarksManagerViewModel {
  public getBreadcrumbs(
    nodes: BookmarksViewNode[],
    currentFolderId: string | null,
  ): BreadcrumbItem[] {
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const trail: BreadcrumbItem[] = [];
    let cursor: string | null = currentFolderId;
    const guard = new Set<string>();

    while (cursor !== null && !guard.has(cursor)) {
      guard.add(cursor);
      const node = byId.get(cursor);
      if (!node) break;
      trail.unshift({ id: node.id, title: node.title });
      cursor = node.parentId;
    }

    trail.unshift({ id: null, title: 'Bookmarks' });
    return trail;
  }

  public filterNodes(
    nodes: BookmarksViewNode[],
    currentFolderId: string | null,
    query: string,
  ): BookmarksViewNode[] {
    const q = query.trim().toLowerCase();
    if (q) {
      return nodes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          (n.url ? n.url.toLowerCase().includes(q) : false),
      );
    }
    return nodes.filter((n) => n.parentId === currentFolderId);
  }

  public exportJson(nodes: BookmarksViewNode[]): string {
    return JSON.stringify({ version: 1, nodes }, null, 2);
  }

  public importJson(raw: string): BookmarksViewNode[] {
    try {
      const parsed = JSON.parse(raw) as { version?: number; nodes?: BookmarksViewNode[] };
      if (parsed.version !== 1 || !Array.isArray(parsed.nodes)) return [];
      return parsed.nodes.filter(
        (n) => typeof n.id === 'string' && typeof n.title === 'string' && (n.type === 'folder' || n.type === 'bookmark'),
      );
    } catch {
      return [];
    }
  }
}
