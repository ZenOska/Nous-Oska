export type ThemePresetId = 'dark' | 'light' | 'oled' | 'nord';

export interface ThemeTokens {
  bgPrimary: string;
  bgSurface: string;
  textPrimary: string;
  accent: string;
  border: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemeTokens> = {
  dark: {
    bgPrimary: '#0f1117',
    bgSurface: '#181b24',
    textPrimary: '#e6edf3',
    accent: '#58a6ff',
    border: '#2d333b',
  },
  light: {
    bgPrimary: '#ffffff',
    bgSurface: '#f6f8fa',
    textPrimary: '#1f2328',
    accent: '#0969da',
    border: '#d0d7de',
  },
  oled: {
    bgPrimary: '#000000',
    bgSurface: '#0a0a0c',
    textPrimary: '#f0f6fc',
    accent: '#79c0ff',
    border: '#1f242b',
  },
  nord: {
    bgPrimary: '#2e3440',
    bgSurface: '#3b4252',
    textPrimary: '#eceff4',
    accent: '#88c0d0',
    border: '#4c566a',
  },
};

/**
 * Resolves CSS custom properties for built-in and custom user themes.
 */
export class ThemeEngine {
  public resolveTokens(
    preset: ThemePresetId = 'dark',
    overrides: Partial<ThemeTokens> = {},
  ): ThemeTokens {
    return { ...THEME_PRESETS[preset], ...overrides };
  }

  public toCssVariables(tokens: ThemeTokens): Record<string, string> {
    return {
      '--nous-bg-primary': tokens.bgPrimary,
      '--nous-bg-surface': tokens.bgSurface,
      '--nous-text-primary': tokens.textPrimary,
      '--nous-accent': tokens.accent,
      '--nous-border': tokens.border,
    };
  }

  public exportThemeJson(preset: ThemePresetId, overrides: Partial<ThemeTokens> = {}): string {
    return JSON.stringify({ preset, overrides: this.resolveTokens(preset, overrides) }, null, 2);
  }
}
