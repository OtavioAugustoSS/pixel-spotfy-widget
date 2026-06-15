import React from 'react';

/**
 * ProgressBar — the crimson glowing seek/progress bar with a bright handle.
 * Click anywhere on the track to seek.
 *
 * @startingPoint section="Player" subtitle="Crimson seek / progress bar" viewport="320x80"
 */
export interface ProgressBarProps {
  /** Progress as 0..1. */
  value?: number;
  /** Total seconds; when set, mm:ss timestamps render below the track. */
  duration?: number;
  /** Called with the seeked ratio (0..1) on click. */
  onSeek?: (ratio: number) => void;
  /** Show remaining (-m:ss) instead of total on the right. Default true. */
  remaining?: boolean;
}
export function ProgressBar(props: ProgressBarProps): JSX.Element;
