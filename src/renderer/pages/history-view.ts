export interface HistoryViewEntry {
  id: string;
  url: string;
  title: string;
  lastVisitedAt: number;
}

export interface HistoryDateGroup {
  label: string;
  dateKey: string;
  entries: HistoryViewEntry[];
}

/**
 * Groups browsing history entries by calendar day (Today, Yesterday, or ISO date)
 * and filters by search query for the nous://history view.
 */
export class HistoryPageViewModel {
  public groupByDate(
    entries: HistoryViewEntry[],
    nowMs: number = Date.now(),
  ): HistoryDateGroup[] {
    const todayKey = this.toDateKey(nowMs);
    const yesterdayKey = this.toDateKey(nowMs - 24 * 60 * 60 * 1000);

    const sorted = [...entries].sort((a, b) => b.lastVisitedAt - a.lastVisitedAt);
    const groupsMap = new Map<string, HistoryDateGroup>();

    for (const entry of sorted) {
      const dateKey = this.toDateKey(entry.lastVisitedAt);
      let group = groupsMap.get(dateKey);
      if (!group) {
        let label = dateKey;
        if (dateKey === todayKey) label = 'Today';
        else if (dateKey === yesterdayKey) label = 'Yesterday';
        group = { label, dateKey, entries: [] };
        groupsMap.set(dateKey, group);
      }
      group.entries.push(entry);
    }

    return Array.from(groupsMap.values());
  }

  public filterAndGroup(
    entries: HistoryViewEntry[],
    query: string,
    nowMs: number = Date.now(),
  ): HistoryDateGroup[] {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? entries.filter(
          (e) => e.title.toLowerCase().includes(q) || e.url.toLowerCase().includes(q),
        )
      : entries;
    return this.groupByDate(filtered, nowMs);
  }

  private toDateKey(ms: number): string {
    return new Date(ms).toISOString().slice(0, 10);
  }
}
