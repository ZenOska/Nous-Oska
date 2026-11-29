export interface LoadingBarViewModel {
  visible: boolean;
  widthPercent: number;
  ariaValueNow: number;
}

/**
 * Computes normalized width and visibility state for the slim top-edge loading bar.
 */
export class LoadingBarController {
  public computeViewModel(isLoading: boolean, progress = 0): LoadingBarViewModel {
    if (!isLoading) {
      return { visible: false, widthPercent: 0, ariaValueNow: 0 };
    }

    const clamped = Number.isFinite(progress) ? Math.max(0.05, Math.min(1, progress)) : 0.05;
    const widthPercent = Math.round(clamped * 100);
    return {
      visible: true,
      widthPercent,
      ariaValueNow: widthPercent,
    };
  }
}
