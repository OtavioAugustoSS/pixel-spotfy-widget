import React from 'react';

/** Badge — a small arcane tag (arcanum, state, sequence). */
export interface BadgeProps {
  /** Color intent. */
  variant?: 'default' | 'crimson' | 'candle' | 'silver';
  /** Optional leading pixel glyph. */
  glyph?: 'play' | 'pause' | 'prev' | 'next' | 'shuffle' | 'repeat' | 'repeat1' | 'volume' | 'mute' | 'queue' | 'cross' | 'seal' | 'eye';
  children?: React.ReactNode;
}
export function Badge(props: BadgeProps): JSX.Element;
