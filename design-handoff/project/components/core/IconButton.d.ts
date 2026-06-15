import React from 'react';

/**
 * IconButton — square pixel-glyph control with a diamond-sigil hover ring.
 * The transport vocabulary of the widget (play, prev, next, shuffle, repeat…).
 *
 * @startingPoint section="Controls" subtitle="Pixel-glyph transport control" viewport="220x120"
 */
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  /** Which pixel glyph to show. */
  glyph?: 'play' | 'pause' | 'prev' | 'next' | 'shuffle' | 'repeat' | 'repeat1' | 'volume' | 'mute' | 'queue' | 'cross' | 'seal' | 'eye';
  /** 'md' (bare) or 'lg' (framed primary, e.g. play/pause). */
  size?: 'md' | 'lg';
  /** Lit-crimson active state (toggles like shuffle/repeat). */
  active?: boolean;
}
export function IconButton(props: IconButtonProps): JSX.Element;
