export interface CustomSearchEngine {
  id: string;
  name: string;
  bang: string;
  template: string;
}

export class SearchEngineManager {
  private readonly engines: Map<string, CustomSearchEngine> = new Map();
  private defaultId = 'duckduckgo';

  constructor() {
    this.register({ id: 'duckduckgo', name: 'DuckDuckGo', bang: '!ddg', template: 'https://duckduckgo.com/?q={query}' });
    this.register({ id: 'kagi', name: 'Kagi', bang: '!k', template: 'https://kagi.com/search?q={query}' });
    this.register({ id: 'brave', name: 'Brave', bang: '!br', template: 'https://search.brave.com/search?q={query}' });
    this.register({ id: 'google', name: 'Google', bang: '!g', template: 'https://www.google.com/search?q={query}' });
  }

  public register(engine: CustomSearchEngine): void {
    this.engines.set(engine.id, { ...engine });
  }

  public setDefault(id: string): boolean {
    if (!this.engines.has(id)) return false;
    this.defaultId = id;
    return true;
  }

  public resolveQuery(rawQuery: string): string {
    const trimmed = rawQuery.trim();
    const parts = trimmed.split(/\s+/);
    const prefix = parts[0]?.toLowerCase() ?? '';
    let engine = this.engines.get(this.defaultId)!;
    let terms = trimmed;

    for (const candidate of this.engines.values()) {
      if (candidate.bang.toLowerCase() === prefix) {
        engine = candidate;
        terms = parts.slice(1).join(' ');
        break;
      }
    }

    return engine.template.replace('{query}', encodeURIComponent(terms));
  }
}
