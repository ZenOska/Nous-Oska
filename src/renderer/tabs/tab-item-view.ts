export type TabVisualIconState = 'spinner' | 'favicon' | 'fallback';
export type TabAudioBadgeState = 'none' | 'playing' | 'muted';

export interface TabItemViewDescriptor {
  id: string;
  title: string;
  iconState: TabVisualIconState;
  faviconUrl: string | null;
  audioBadge: TabAudioBadgeState;
  audioAriaLabel: string | null;
}

/**
 * Resolves visual icon (spinner vs. favicon vs. fallback) and audio/mute badge
 * descriptors for individual tab items in the tab strip.
 */
export class TabItemViewResolver {
  public resolve(input: {
    id: string;
    title: string;
    isLoading: boolean;
    faviconUrl?: string | null;
    isAudible?: boolean;
    isMuted?: boolean;
  }): TabItemViewDescriptor {
    let iconState: TabVisualIconState = 'fallback';
    let faviconUrl: string | null = null;

    if (input.isLoading) {
      iconState = 'spinner';
    } else if (input.faviconUrl && input.faviconUrl.trim()) {
      iconState = 'favicon';
      faviconUrl = input.faviconUrl.trim();
    }

    let audioBadge: TabAudioBadgeState = 'none';
    let audioAriaLabel: string | null = null;
    if (input.isMuted) {
      audioBadge = 'muted';
      audioAriaLabel = 'Unmute tab';
    } else if (input.isAudible) {
      audioBadge = 'playing';
      audioAriaLabel = 'Mute tab';
    }

    return {
      id: input.id,
      title: input.title,
      iconState,
      faviconUrl,
      audioBadge,
      audioAriaLabel,
    };
  }
}
