export interface MainTabRecord {
  readonly id: string;
  title: string;
  url: string;
  faviconUrl?: string;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  pinned: boolean;
  muted: boolean;
  readonly createdAt: number;
}

export interface TabRegistrySnapshot {
  tabs: MainTabRecord[];
  activeTabId: string | null;
}
