import React from 'react';

/**
 * Panel — the baroque silver-framed container with corner sigils + hard
 * drop shadow. The base surface of the widget's chrome.
 *
 * @startingPoint section="Surfaces" subtitle="Baroque framed panel with corner sigils" viewport="360x240"
 */
export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional uppercase arcane title bar. */
  title?: string;
  /** Render the four corner sigils. Default true. */
  corners?: boolean;
  /** Pad the body. Default true. */
  padded?: boolean;
  children?: React.ReactNode;
}
export function Panel(props: PanelProps): JSX.Element;
