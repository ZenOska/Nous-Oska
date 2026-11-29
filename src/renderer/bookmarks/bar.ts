export interface BookmarksBarItem {
  id: string;
  title: string;
  url: string;
  faviconUrl?: string;
}

export interface StarToggleResult {
  starred: boolean;
  item?: BookmarksBarItem;
}

/**
 * Manages the Bookmarks Bar visibility, ordered items, and one-click
 * omnibox star toggle (Ctrl+D) state.
 */
export class BookmarksBarController {
  private visible = true;
  private readonly items: BookmarksBarItem[] = [];
  private nextId = 1;

  public isVisible(): boolean {
    return this.visible;
  }

  public setVisible(visible: boolean): void {
    this.visible = visible;
  }

  public toggleVisible(): boolean {
    this.visible = !this.visible;
    return this.visible;
  }

  public isStarred(url: string): boolean {
    return this.items.some((i) => i.url === url);
  }

  public toggleStar(url: string, title: string, faviconUrl?: string): StarToggleResult {
    const existingIdx = this.items.findIndex((i) => i.url === url);
    if (existingIdx !== -1) {
      const [removed] = this.items.splice(existingIdx, 1);
      return { starred: false, item: removed };
    }

    const created: BookmarksBarItem = {
      id: `bar-${this.nextId++}`,
      title: title.trim() || url,
      url,
      faviconUrl,
    };
    this.items.push(created);
    return { starred: true, item: { ...created } };
  }

  public getItems(): BookmarksBarItem[] {
    return this.items.map((i) => ({ ...i }));
  }
}
