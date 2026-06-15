import React from 'react';

/** TrackRow — one entry in the "Próximas visões" queue. */
export interface TrackRowProps {
  /** Position number shown at the left (optional). */
  index?: number | string;
  title: string;
  artist: string;
  /** Seconds (renders mm:ss) or a pre-formatted string. */
  duration?: number | string;
  /** PixelCover seed + hue for the thumbnail. */
  seed?: number;
  hue?: 'crimson' | 'silver' | 'candle';
  /** Highlight as the currently-playing / selected row. */
  active?: boolean;
  onClick?: () => void;
}
export function TrackRow(props: TrackRowProps): JSX.Element;
