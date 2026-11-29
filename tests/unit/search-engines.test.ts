import { describe, expect, it } from 'vitest';
import { SearchEngineManager } from '../../src/main/search/engines.js';

describe('SearchEngineManager (#83)', () => {
  it('supports custom engine registration, default switching, and bang resolution', () => {
    const mgr = new SearchEngineManager();
    mgr.register({ id: 'github', name: 'GitHub', bang: '!gh', template: 'https://github.com/search?q={query}' });
    expect(mgr.setDefault('kagi')).toBe(true);
    expect(mgr.setDefault('missing')).toBe(false);

    expect(mgr.resolveQuery('electron')).toBe('https://kagi.com/search?q=electron');
    expect(mgr.resolveQuery('!gh nous-oska')).toBe('https://github.com/search?q=nous-oska');
  });
});
