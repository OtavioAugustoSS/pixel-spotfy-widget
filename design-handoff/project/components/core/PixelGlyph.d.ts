import React from 'react';
import { PixelGlyph, GLYPH_NAMES } from './PixelGlyph.jsx';

/** PixelGlyph — a crisp pixel-art icon (transport & sigil marks). */
export interface PixelGlyphProps {
  /** Which bitmap glyph to render. */
  name?: 'play' | 'pause' | 'prev' | 'next' | 'shuffle' | 'repeat' | 'repeat1' | 'volume' | 'mute' | 'queue' | 'cross' | 'seal' | 'eye';
  /** Rendered width in px (height follows the bitmap aspect). */
  size?: number;
  /** Fill color; defaults to currentColor so it inherits text color. */
  color?: string;
  style?: React.CSSProperties;
}
export function PixelGlyph(props: PixelGlyphProps): JSX.Element;
export const GLYPH_NAMES: string[];
