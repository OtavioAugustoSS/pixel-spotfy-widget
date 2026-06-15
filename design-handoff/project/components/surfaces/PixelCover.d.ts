import React from 'react';

/** PixelCover — procedural pixel-art album cover (symmetric arcane sigil). */
export interface PixelCoverProps {
  /** Deterministic seed — same seed renders the same sigil. */
  seed?: number;
  /** Tint family. */
  hue?: 'crimson' | 'silver' | 'candle';
  /** Pixel size of the square. */
  size?: number;
  /** Wrap in the chunky silver frame + hard shadow. */
  framed?: boolean;
}
export function PixelCover(props: PixelCoverProps): JSX.Element;
