export type BookmarkNodeType = 'folder' | 'bookmark';

export interface BookmarkNode {
  id: string;
  parentId: string | null;
  type: BookmarkNodeType;
  title: string;
  url?: string;
  position: number;
  createdAt: number;
}

/**
 * Manages hierarchical bookmark folders, items, circular-move protection,
 * and Netscape HTML import/export.
 */
export class BookmarksStore {
  private readonly nodes: Map<string, BookmarkNode> = new Map();
  private nextId = 1;

  public createFolder(title: string, parentId: string | null = null): BookmarkNode {
    if (parentId !== null && this.nodes.get(parentId)?.type !== 'folder') {
      throw new Error(`Invalid parent folder: ${parentId}`);
    }

    const position = this.getChildren(parentId).length;
    const node: BookmarkNode = {
      id: `bm-${this.nextId++}`,
      parentId,
      type: 'folder',
      title: title.trim() || 'New Folder',
      position,
      createdAt: Date.now(),
    };
    this.nodes.set(node.id, node);
    return { ...node };
  }

  public addBookmark(title: string, url: string, parentId: string | null = null): BookmarkNode {
    if (parentId !== null && this.nodes.get(parentId)?.type !== 'folder') {
      throw new Error(`Invalid parent folder: ${parentId}`);
    }

    const position = this.getChildren(parentId).length;
    const node: BookmarkNode = {
      id: `bm-${this.nextId++}`,
      parentId,
      type: 'bookmark',
      title: title.trim() || url,
      url,
      position,
      createdAt: Date.now(),
    };
    this.nodes.set(node.id, node);
    return { ...node };
  }

  public moveNode(id: string, targetParentId: string | null): boolean {
    const node = this.nodes.get(id);
    if (!node) return false;

    if (targetParentId !== null) {
      const targetParent = this.nodes.get(targetParentId);
      if (!targetParent || targetParent.type !== 'folder') {
        throw new Error(`Invalid target folder: ${targetParentId}`);
      }
      if (this.isDescendantOrSelf(targetParentId, id)) {
        throw new Error('Cannot move folder into itself or its descendant');
      }
    }

    node.parentId = targetParentId;
    node.position = this.getChildren(targetParentId).filter((c) => c.id !== id).length;
    return true;
  }

  public removeNode(id: string): boolean {
    const node = this.nodes.get(id);
    if (!node) return false;

    if (node.type === 'folder') {
      for (const child of this.getChildren(id)) {
        this.removeNode(child.id);
      }
    }
    return this.nodes.delete(id);
  }

  public getChildren(parentId: string | null): BookmarkNode[] {
    return Array.from(this.nodes.values())
      .filter((n) => n.parentId === parentId)
      .sort((a, b) => a.position - b.position)
      .map((n) => ({ ...n }));
  }

  public exportNetscapeHtml(): string {
    const lines = [
      '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
      '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
      '<TITLE>Bookmarks</TITLE>',
      '<H1>Bookmarks</H1>',
      '<DL><p>',
    ];
    this.renderHtmlNodes(null, lines, '  ');
    lines.push('</DL><p>');
    return lines.join('\n');
  }

  public importNetscapeHtml(html: string): number {
    const anchorRegex = /<A\s+[^>]*HREF="([^"]+)"[^>]*>([^<]*)<\/A>/gi;
    let imported = 0;
    let match: RegExpExecArray | null;
    while ((match = anchorRegex.exec(html)) !== null) {
      const url = match[1].trim();
      const title = match[2].trim() || url;
      if (url) {
        this.addBookmark(title, url, null);
        imported++;
      }
    }
    return imported;
  }

  private renderHtmlNodes(parentId: string | null, lines: string[], indent: string): void {
    for (const node of this.getChildren(parentId)) {
      if (node.type === 'folder') {
        lines.push(`${indent}<DT><H3>${this.escapeHtml(node.title)}</H3>`);
        lines.push(`${indent}<DL><p>`);
        this.renderHtmlNodes(node.id, lines, `${indent}  `);
        lines.push(`${indent}</DL><p>`);
      } else if (node.url) {
        lines.push(
          `${indent}<DT><A HREF="${this.escapeHtml(node.url)}">${this.escapeHtml(node.title)}</A>`,
        );
      }
    }
  }

  private isDescendantOrSelf(candidateId: string, ancestorId: string): boolean {
    let cur: string | null = candidateId;
    while (cur !== null) {
      if (cur === ancestorId) return true;
      cur = this.nodes.get(cur)?.parentId ?? null;
    }
    return false;
  }

  private escapeHtml(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
