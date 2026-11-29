import { describe, expect, it } from 'vitest';
import { ThemeEngine } from '../../src/renderer/themes/engine.js';

describe('ThemeEngine (#56)', () => {
  it('resolves presets, merges overrides, and maps CSS variables', () => {
    const engine = new ThemeEngine();
    const tokens = engine.resolveTokens('oled', { accent: '#ff7b72' });
    expect(tokens.bgPrimary).toBe('#000000');
    expect(tokens.accent).toBe('#ff7b72');

    const vars = engine.toCssVariables(tokens);
    expect(vars['--nous-bg-primary']).toBe('#000000');
    expect(vars['--nous-accent']).toBe('#ff7b72');

    const json = engine.exportThemeJson('nord');
    expect(json).toContain('#2e3440');
  });
});
