export type ThemePreference = 'system' | 'dark' | 'light' | 'oled';
export type StartupBehavior = 'new-tab' | 'restore-session' | 'home-page';

export interface NousPreferences {
  theme: ThemePreference;
  startupBehavior: StartupBehavior;
  defaultSearchEngineId: string;
  httpsOnly: boolean;
  sendGpc: boolean;
  tabLayout: 'horizontal' | 'vertical';
}

export const DEFAULT_PREFERENCES: NousPreferences = {
  theme: 'system',
  startupBehavior: 'restore-session',
  defaultSearchEngineId: 'duckduckgo',
  httpsOnly: true,
  sendGpc: true,
  tabLayout: 'horizontal',
};

export interface SearchEngineEntry {
  id: string;
  name: string;
  bang: string;
  searchUrlTemplate: string;
}

export const BUILTIN_SEARCH_ENGINES: SearchEngineEntry[] = [
  {
    id: 'duckduckgo',
    name: 'DuckDuckGo',
    bang: '!ddg',
    searchUrlTemplate: 'https://duckduckgo.com/?q={query}',
  },
  {
    id: 'brave',
    name: 'Brave Search',
    bang: '!br',
    searchUrlTemplate: 'https://search.brave.com/search?q={query}',
  },
  {
    id: 'kagi',
    name: 'Kagi',
    bang: '!k',
    searchUrlTemplate: 'https://kagi.com/search?q={query}',
  },
  {
    id: 'google',
    name: 'Google',
    bang: '!g',
    searchUrlTemplate: 'https://www.google.com/search?q={query}',
  },
];

export type PreferencesListener = (prefs: NousPreferences) => void;

/**
 * Typed preferences store with live subscriber broadcasts.
 */
export class PreferencesStore {
  private prefs: NousPreferences;
  private readonly listeners: Set<PreferencesListener> = new Set();

  constructor(initial: Partial<NousPreferences> = {}) {
    this.prefs = { ...DEFAULT_PREFERENCES, ...initial };
  }

  public getAll(): NousPreferences {
    return { ...this.prefs };
  }

  public get<K extends keyof NousPreferences>(key: K): NousPreferences[K] {
    return this.prefs[key];
  }

  public update(patch: Partial<NousPreferences>): NousPreferences {
    this.prefs = { ...this.prefs, ...patch };
    const snap = this.getAll();
    for (const listener of this.listeners) {
      listener(snap);
    }
    return snap;
  }

  public subscribe(listener: PreferencesListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

/**
 * Resolves search queries with !bang overrides and URL encoding.
 */
export class SearchEngineRegistry {
  private readonly engines: Map<string, SearchEngineEntry> = new Map();

  constructor(initial: SearchEngineEntry[] = BUILTIN_SEARCH_ENGINES) {
    for (const e of initial) {
      this.engines.set(e.id, e);
    }
  }

  public buildSearchUrl(rawQuery: string, defaultEngineId = 'duckduckgo'): string {
    const trimmed = rawQuery.trim();
    const parts = trimmed.split(/\s+/);
    const maybeBang = parts[0]?.toLowerCase();

    let selected = this.engines.get(defaultEngineId) ?? BUILTIN_SEARCH_ENGINES[0];
    let queryText = trimmed;

    if (maybeBang && maybeBang.startsWith('!')) {
      for (const engine of this.engines.values()) {
        if (engine.bang.toLowerCase() === maybeBang) {
          selected = engine;
          queryText = parts.slice(1).join(' ');
          break;
        }
      }
    }

    return selected.searchUrlTemplate.replace('{query}', encodeURIComponent(queryText));
  }

  public list(): SearchEngineEntry[] {
    return Array.from(this.engines.values());
  }
}
