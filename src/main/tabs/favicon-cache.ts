export interface FaviconCacheEntry {
  origin: string;
  faviconUrl: string;
  updatedAt: number;
}

export const DEFAULT_FAVICON_CACHE_CAPACITY = 250;
export const DEFAULT_FAVICON_TTL_MS = 24 * 60 * 60 * 1000;

/**
 * Bounded LRU cache storing validated favicons keyed by page origin.
 */
export class FaviconCache {
  private readonly cache: Map<string, FaviconCacheEntry> = new Map();

  constructor(
    private readonly capacity: number = DEFAULT_FAVICON_CACHE_CAPACITY,
    private readonly ttlMs: number = DEFAULT_FAVICON_TTL_MS,
  ) {}

  public isValidFaviconUrl(url: string): boolean {
    if (typeof url !== 'string' || !url.trim()) {
      return false;
    }

    if (url.startsWith('data:image/')) {
      return true;
    }

    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  public extractOrigin(pageUrl: string): string | null {
    try {
      const parsed = new URL(pageUrl);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return null;
      }
      return parsed.origin;
    } catch {
      return null;
    }
  }

  public set(pageUrl: string, faviconUrl: string, now: number = Date.now()): boolean {
    const origin = this.extractOrigin(pageUrl);
    if (!origin || !this.isValidFaviconUrl(faviconUrl)) {
      return false;
    }

    if (this.cache.has(origin)) {
      this.cache.delete(origin);
    } else if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey !== undefined) {
        this.cache.delete(oldestKey);
      }
    }

    this.cache.set(origin, { origin, faviconUrl, updatedAt: now });
    return true;
  }

  public get(pageUrl: string, now: number = Date.now()): string | null {
    const origin = this.extractOrigin(pageUrl);
    if (!origin) {
      return null;
    }

    const entry = this.cache.get(origin);
    if (!entry) {
      return null;
    }

    if (now - entry.updatedAt > this.ttlMs) {
      this.cache.delete(origin);
      return null;
    }

    // Refresh LRU order
    this.cache.delete(origin);
    this.cache.set(origin, entry);
    return entry.faviconUrl;
  }

  public size(): number {
    return this.cache.size;
  }

  public clear(): void {
    this.cache.clear();
  }
}
