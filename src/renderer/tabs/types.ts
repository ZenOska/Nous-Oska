export interface Tab {
  id: number;
  title: string;
  url: string;
  favicon: string;
  active: boolean;
  isLoading?: boolean;
  canGoBack?: boolean;
  canGoForward?: boolean;
  createdAt?: number;
}

export type TabChangeListener = (
  tab: Tab,
  event: 'created' | 'closed' | 'switched' | 'updated',
) => void;
