export type AutocompleteSource = 'open-tab' | 'bookmark' | 'history' | 'search';

export interface AutocompleteCandidate {
  source: Exclude<AutocompleteSource, 'search'>;
  title: string;
  url: string;
  tabId?: string;
  visitCount?: number;
}

export interface AutocompleteSuggestion {
  source: AutocompleteSource;
  title: string;
  url: string;
  tabId?: string;
  score: number;
}

const SOURCE_PRIORITY: Record<Exclude<AutocompleteSource, 'search'>, number> = {
  'open-tab': 300,
  bookmark: 200,
  history: 100,
};

/**
 * Ranks unified Omnibox suggestions across Open Tabs, Bookmarks, History,
 * and fallback Web Search.
 */
export class OmniboxAutocompleteEngine {
  public suggest(
    query: string,
    candidates: AutocompleteCandidate[],
    searchUrlBuilder: (q: string) => string,
    limit = 8,
  ): AutocompleteSuggestion[] {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [];
    }

    const deduped = new Map<string, AutocompleteSuggestion>();

    for (const c of candidates) {
      const titleLower = c.title.toLowerCase();
      const urlLower = c.url.toLowerCase();
      if (!titleLower.includes(q) && !urlLower.includes(q)) {
        continue;
      }

      let score = SOURCE_PRIORITY[c.source];
      if (titleLower.startsWith(q) || urlLower.includes(`://${q}`)) {
        score += 50;
      }
      score += Math.min(40, c.visitCount ?? 0);

      const existing = deduped.get(c.url);
      if (!existing || score > existing.score) {
        deduped.set(c.url, {
          source: c.source,
          title: c.title,
          url: c.url,
          tabId: c.tabId,
          score,
        });
      }
    }

    const ranked = Array.from(deduped.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.max(1, limit - 1));

    ranked.push({
      source: 'search',
      title: `Search for "${query.trim()}"`,
      url: searchUrlBuilder(query.trim()),
      score: 1,
    });

    return ranked.slice(0, limit);
  }
}
