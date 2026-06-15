import React from 'react';

/**
 * SigilButton — the arcane primary action button (chunky silver frame,
 * hard shadow, crimson glow on hover, presses into its own shadow).
 *
 * @startingPoint section="Controls" subtitle="Arcane primary action button" viewport="320x120"
 */
export interface SigilButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual intent. */
  variant?: 'primary' | 'ghost' | 'danger';
  /** Optional pixel glyph rendered before the label. */
  glyph?: 'play' | 'pause' | 'prev' | 'next' | 'shuffle' | 'repeat' | 'repeat1' | 'volume' | 'mute' | 'queue' | 'cross' | 'seal' | 'eye';
  children?: React.ReactNode;
}
export function SigilButton(props: SigilButtonProps): JSX.Element;
