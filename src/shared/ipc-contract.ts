// Contrato da ponte preload -> renderer (window.api).
import type { PlayerSnapshot, QueueItem, RepeatMode } from "./types";

export interface UiApi {
  setInteractive(interactive: boolean): void;
  setCollapsed(collapsed: boolean): void;
  quit(): void;
  onMoved?(cb: (intensity: number) => void): void;
}

export interface AuthStatus {
  connected: boolean;
  premium: boolean;
  displayName: string | null;
}

export interface AuthApi {
  login(): Promise<AuthStatus>;
  logout(): Promise<void>;
  status(): Promise<AuthStatus>;
  onChange(cb: (s: AuthStatus) => void): void;
}

export interface PlayerApi {
  getState(): Promise<PlayerSnapshot | null>;
  onState(cb: (s: PlayerSnapshot) => void): () => void;
  play(): void;
  pause(): void;
  next(): void;
  previous(): void;
  seek(ms: number): void;
  setVolume(pct: number): void;
  setShuffle(on: boolean): void;
  setRepeat(mode: RepeatMode): void;
  setSaved(saved: boolean): void;
}

export interface QueueApi {
  get(): Promise<QueueItem[]>;
  onUpdate?(cb: (q: QueueItem[]) => void): () => void;
}

export interface PreloadApi {
  ui: UiApi;
  auth?: AuthApi;
  player?: PlayerApi;
  queue?: QueueApi;
}

declare global {
  interface Window {
    api?: PreloadApi;
  }
}
